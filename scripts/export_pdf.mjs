import { execFileSync } from 'node:child_process'
import { mkdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const python = process.platform === 'win32' ? 'python' : 'python3'
const slugs = JSON.parse(execFileSync(python, [
  path.join(root, 'scripts', 'export_docx.py'),
  '--list-json'
], { encoding: 'utf8' }))
const exportsDir = path.join(root, 'docs', '.vitepress', 'dist', 'exports')
const baseUrl = 'http://127.0.0.1:4173/kpz-lecture/'

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ colorScheme: 'light' })
  for (const slug of slugs) {
    const encodedSlug = slug.split('/').map(encodeURIComponent).join('/')
    const url = new URL(encodedSlug + '.html', baseUrl).href
    const response = await page.goto(url, { waitUntil: 'networkidle' })
    if (!response || !response.ok()) {
      throw new Error(`Failed to load ${url}: ${response?.status() ?? 'no response'}`)
    }
    const hrefs = await page.locator('.export-buttons').first().locator('a').evaluateAll(
      links => links.map(link => link.getAttribute('href'))
    )
    const expectedHrefs = ['pdf', 'docx'].map(ext =>
      new URL(`exports/${encodedSlug}.${ext}`, baseUrl).pathname
    )
    if (hrefs.length !== expectedHrefs.length || hrefs.some((href, i) => href !== expectedHrefs[i])) {
      throw new Error(`Export links for ${slug} do not match generated paths: ${hrefs.join(', ')}`)
    }
    const docx = path.join(exportsDir, ...slug.split('/')) + '.docx'
    if (!(await stat(docx)).isFile()) {
      throw new Error(`Word export is not a file: ${docx}`)
    }
    await page.evaluate(() => document.fonts.ready)
    const target = path.join(exportsDir, ...slug.split('/')) + '.pdf'
    await mkdir(path.dirname(target), { recursive: true })
    await page.pdf({ path: target, format: 'A4', preferCSSPageSize: true, printBackground: true })
    const pdf = await readFile(target)
    if (pdf.length < 1024 || !pdf.subarray(0, 5).equals(Buffer.from('%PDF-'))) {
      throw new Error(`Invalid or undersized PDF: ${target} (${pdf.length} bytes)`)
    }
    console.log(`Exported ${slug}.pdf`)
  }
} finally {
  await browser.close()
}
