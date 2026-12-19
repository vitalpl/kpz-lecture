import argparse
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile


ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
EXPORTS = DOCS / "public" / "exports"
EXCLUDED_DIRS = {".vitepress", "node_modules", "public", "dist"}


def render_mermaid_blocks(text: str, temp_dir: Path, puppeteer_config: Path | None = None) -> str:
    lines = text.splitlines(keepends=True)
    result = []
    mmdc = shutil.which("mmdc")
    index = 0
    diagram = 0
    while index < len(lines):
        opening = re.match(r"^ {0,3}(`{3,}|~{3,})([^\r\n]*)", lines[index])
        if not opening:
            result.append(lines[index])
            index += 1
            continue
        marker, info = opening.groups()
        closing = re.compile(rf"^ {{0,3}}{re.escape(marker[0])}{{{len(marker)},}}[ \t]*(?:\r?\n)?$")
        end = index + 1
        while end < len(lines) and not closing.match(lines[end]):
            end += 1
        if end == len(lines):
            result.extend(lines[index:])
            break
        block = "".join(lines[index:end + 1])
        if marker[0] != "`" or info.strip() != "mermaid":
            result.append(block)
        elif not mmdc:
            print("Warning: mmdc not found; Mermaid diagram kept as code.", file=sys.stderr)
            result.append(block)
        else:
            diagram += 1
            source = temp_dir / f"mermaid-{diagram}.mmd"
            image = temp_dir / f"mermaid-{diagram}.png"
            source.write_text("".join(lines[index + 1:end]), encoding="utf-8")
            command = [mmdc, "-i", str(source), "-o", str(image), "-b", "white", "-t", "neutral", "-s", "2"]
            if puppeteer_config is not None:
                command.extend(["-p", str(puppeteer_config)])
            try:
                subprocess.run(command, check=True, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=120)
                if not image.is_file() or image.read_bytes()[:8] != b"\x89PNG\r\n\x1a\n":
                    raise ValueError("mmdc did not produce a valid PNG")
            except (OSError, subprocess.SubprocessError, ValueError) as error:
                detail = error.stderr.strip() if isinstance(error, subprocess.CalledProcessError) and error.stderr else str(error)
                print(f"Warning: Mermaid diagram could not be rendered; kept as code: {detail}", file=sys.stderr)
                result.append(block)
            else:
                result.append(f"![Діаграма](<{image.as_posix()}>)\n")
        index = end + 1
    return "".join(result)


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
    parser.add_argument("--puppeteer-config", type=Path, help="Path to a Puppeteer launch configuration JSON file.")
    args = parser.parse_args()
    pages = content_pages(DOCS)
    if not pages:
        sys.exit(f"No Markdown content found in {DOCS}")
    if args.list_json:
        print(json.dumps([path.with_suffix("").as_posix() for path in pages], ensure_ascii=True))
        return
    if not shutil.which("pandoc"):
        sys.exit("Pandoc is required to generate DOCX files; install it and add it to PATH.")

    with tempfile.TemporaryDirectory(prefix="kpz-mermaid-") as temp:
        temp_dir = Path(temp)
        puppeteer_config = args.puppeteer_config
        if puppeteer_config is None:
            options = {}
            if sys.platform.startswith("linux"):
                options["args"] = ["--no-sandbox", "--disable-setuid-sandbox"]
            browser = os.environ.get("PUPPETEER_EXECUTABLE_PATH")
            if browser:
                options["executablePath"] = browser
            if options:
                puppeteer_config = temp_dir / "puppeteer.json"
                puppeteer_config.write_text(json.dumps(options), encoding="utf-8")

        for relative in pages:
            source = DOCS / relative
            target = (EXPORTS / relative).with_suffix(".docx")
            target.parent.mkdir(parents=True, exist_ok=True)
            with tempfile.TemporaryDirectory(dir=temp_dir) as diagrams:
                markdown = render_mermaid_blocks(source.read_text(encoding="utf-8-sig"), Path(diagrams), puppeteer_config)
                subprocess.run(
                    [
                        "pandoc",
                        "--from=markdown",
                        "--to=docx",
                        f"--resource-path={os.pathsep.join(map(str, (source.parent, DOCS, DOCS / 'public')))}",
                        f"--output={target}",
                    ],
                    input=pandoc_markdown(markdown),
                    encoding="utf-8",
                    check=True,
                )
            print(f"Exported {relative} -> {target.relative_to(ROOT)}", flush=True)


if __name__ == "__main__":
    main()
