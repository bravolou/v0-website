import { chromium } from "playwright"

const BASE_URL = "http://localhost:3000"
const HEADER_OFFSET = 80
const TOLERANCE = 30

const tests = [
  { label: "헤더 · 브랜드", selector: 'header nav a[href="#brand"]', targetId: "brand" },
  { label: "헤더 · 컬렉션", selector: 'header nav a[href="#collections"]', targetId: "collections" },
  { label: "헤더 · 지속가능성", selector: 'header nav a[href="#sustainability"]', targetId: "sustainability" },
  { label: "헤더 · 채용", selector: 'header nav a[href="#careers"]', targetId: "careers" },
  { label: "헤더 · 문의하기", selector: 'header a[href="#contact"]', targetId: "contact" },
  { label: "히어로 · 컬렉션 보기", selector: 'a[href="#collections"]:has-text("컬렉션 보기")', targetId: "collections" },
  { label: "히어로 · 브랜드 이야기", selector: 'a[href="#brand"]:has-text("브랜드 이야기")', targetId: "brand" },
  { label: "푸터 · 채용", selector: 'footer a[href="#careers"]', targetId: "careers" },
  { label: "푸터 · 브랜드 스토리", selector: 'footer a[href="#brand"]', targetId: "brand" },
  { label: "푸터 · 지속가능성", selector: 'footer a[href="#sustainability"]', targetId: "sustainability" },
  { label: "푸터 · 매장 안내", selector: 'footer a[href="#contact"]:has-text("매장 안내")', targetId: "contact" },
]

async function getSectionTop(page, id) {
  return page.evaluate((sectionId) => {
    const el = document.getElementById(sectionId)
    if (!el) return null
    return el.getBoundingClientRect().top
  }, id)
}

async function main() {
  const browser = await chromium.launch({ headless: true })
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })

  await page.goto(BASE_URL, { waitUntil: "networkidle" })

  const results = []

  for (const test of tests) {
    await page.goto(BASE_URL, { waitUntil: "networkidle" })
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForTimeout(300)

    const link = page.locator(test.selector).first()
    const exists = (await link.count()) > 0

    if (!exists) {
      results.push({ ...test, ok: false, reason: "링크를 찾을 수 없음" })
      continue
    }

    await link.click()
    await page.waitForFunction(
      ([targetId, offset, tolerance]) => {
        const el = document.getElementById(targetId)
        if (!el) return false
        const top = el.getBoundingClientRect().top
        return Math.abs(top - offset) <= tolerance
      },
      [test.targetId, HEADER_OFFSET, TOLERANCE],
      { timeout: 5000 }
    ).catch(() => {})

    const top = await getSectionTop(page, test.targetId)
    const hash = await page.evaluate(() => window.location.hash)

    if (top === null) {
      results.push({ ...test, ok: false, reason: `섹션 #${test.targetId} 없음`, hash })
      continue
    }

    const ok = Math.abs(top - HEADER_OFFSET) <= TOLERANCE
    results.push({
      ...test,
      ok,
      top: Math.round(top),
      expected: HEADER_OFFSET,
      hash,
      reason: ok ? "정확한 위치" : `오프셋 ${Math.round(top)}px (기대 ${HEADER_OFFSET}px)`,
    })
  }

  await browser.close()

  console.log("\n=== 네비게이션 스크롤 테스트 결과 ===\n")
  for (const r of results) {
    const status = r.ok ? "✓ PASS" : "✗ FAIL"
    console.log(`${status}  ${r.label}`)
    console.log(`       → #${r.targetId} | ${r.reason}${r.hash ? ` | URL: ${r.hash}` : ""}`)
  }

  const failed = results.filter((r) => !r.ok)
  console.log(`\n총 ${results.length}개 중 ${results.length - failed.length}개 통과, ${failed.length}개 실패\n`)
  process.exit(failed.length > 0 ? 1 : 0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
