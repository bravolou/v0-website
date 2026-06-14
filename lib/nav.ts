export const SECTIONS = {
  top: "top",
  brand: "brand",
  collections: "collections",
  sustainability: "sustainability",
  careers: "careers",
  contact: "contact",
} as const

export type SectionId = (typeof SECTIONS)[keyof typeof SECTIONS]

export function sectionHref(id: SectionId) {
  return `#${id}`
}

export const navItems = [
  { label: "브랜드", href: sectionHref("brand") },
  { label: "컬렉션", href: sectionHref("collections") },
  { label: "지속가능성", href: sectionHref("sustainability") },
  { label: "채용", href: sectionHref("careers") },
] as const

export const footerLinks = {
  쇼핑: [
    { label: "여성", href: sectionHref("collections") },
    { label: "남성", href: sectionHref("collections") },
    { label: "액세서리", href: sectionHref("collections") },
    { label: "기프트 카드", href: sectionHref("collections") },
  ],
  브랜드: [
    { label: "브랜드 스토리", href: sectionHref("brand") },
    { label: "지속가능성", href: sectionHref("sustainability") },
    { label: "매장 안내", href: sectionHref("contact") },
    { label: "채용", href: sectionHref("careers") },
  ],
  고객지원: [
    { label: "배송 안내", href: sectionHref("contact") },
    { label: "교환·반품", href: sectionHref("contact") },
    { label: "수선 서비스", href: sectionHref("contact") },
    { label: "자주 묻는 질문", href: sectionHref("contact") },
  ],
} as const
