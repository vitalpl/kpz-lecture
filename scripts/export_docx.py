import argparse
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys


ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
EXPORTS = DOCS / "public" / "exports"
EXCLUDED_DIRS = {".vitepress", "node_modules", "public", "dist"}


def content_pages(docs: Path) -> list[Path]:
    pages = []
    for directory, dirs, files in os.walk(docs):
        dirs[:] = sorted(d for d in dirs if d not in EXCLUDED_DIRS)
        for name in sorted(files):
            if not name.endswith(".md"):
                continue
            path = Path(directory) / name
            relative = path.relative_to(docs)
            if relative == Path("index.md"):
                text = path.read_text(encoding="utf-8-sig")
                frontmatter = re.match(r"\A---[ \t]*\r?\n(.*?)\r?\n---[ \t]*(?:\r?\n|$)", text, re.S)
                if frontmatter and re.search(
                    r"""(?m)^layout:\s*['"]?home['"]?\s*(?:#.*)?$""",
                    frontmatter.group(1),
                ):
                    continue
            pages.append(relative)
    return sorted(pages)


def pandoc_markdown(text: str) -> str:
    lines = []
    code_fence = None
    container_depth = 0
    for line in text.splitlines(keepends=True):
        fence = re.match(r"^ {0,3}(`{3,}|~{3,})", line)
        if fence:
            marker = fence.group(1)
            if code_fence is None:
                code_fence = marker
            elif marker[0] == code_fence[0] and len(marker) >= len(code_fence):
                code_fence = None
        if code_fence is None and not fence:
            opening = re.match(r"^ {0,3}:::\s*(info|tip|warning|danger|details)(?:[ \t]+(.*?))?[ \t]*$", line)
            if opening:
                container_depth += 1
                title = opening.group(2)
                lines.append(f"\n**{title}**\n\n" if title else "\n")
                continue
            if container_depth and re.match(r"^ {0,3}:::[ \t]*$", line):
                container_depth -= 1
                lines.append("\n")
                continue
        lines.append(line)
    return "".join(lines)


def main() -> None:
    parser = argparse.ArgumentParser(description="Export VitePress pages to Word.")
    parser.add_argument("--list-json", action="store_true", help="Print export paths without extensions.")
    args = parser.parse_args()
    pages = content_pages(DOCS)
    if not pages:
        sys.exit(f"No Markdown content found in {DOCS}")
    if args.list_json:
        print(json.dumps([path.with_suffix("").as_posix() for path in pages], ensure_ascii=True))
        return
    if not shutil.which("pandoc"):
        sys.exit("Pandoc is required to generate DOCX files; install it and add it to PATH.")

    for relative in pages:
        source = DOCS / relative
        target = (EXPORTS / relative).with_suffix(".docx")
        target.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            [
                "pandoc",
                "--from=markdown",
                "--to=docx",
                f"--resource-path={os.pathsep.join(map(str, (source.parent, DOCS, DOCS / 'public')))}",
                f"--output={target}",
            ],
            input=pandoc_markdown(source.read_text(encoding="utf-8-sig")),
            encoding="utf-8",
            check=True,
        )
        print(f"Exported {relative} -> {target.relative_to(ROOT)}", flush=True)


if __name__ == "__main__":
    main()
