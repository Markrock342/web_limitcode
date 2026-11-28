import type { Locale } from "@/lib/i18n/config";
import { FACTORY_ERP_AI_PATH } from "@/lib/factory-erp-ai";
import { ERP_SERVICE_PATH } from "@/lib/erp-service";
import { ERP_GUIDE_PATH } from "@/lib/erp-guide";
import { CASE_STUDIES_PATH } from "@/lib/case-studies";

export type NavLink = { href: string; label: string; desc?: string; isNew?: boolean };
export type NavItem = NavLink & { children?: NavLink[] };

type Copy = {
  erpAi: string;
  newBadge: string;
  services: string;
  work: string;
  pricing: string;
  about: string;
  contact: string;
  messenger: string;
  links: Record<
    "factoryAi" | "erp" | "allServices" | "guide" | "showcase" | "caseStudies" | "clients" | "news" | "why" | "process" | "profile",
    { label: string; desc: string }
  >;
};

const COPY: Record<Locale, Copy> = {
  th: {
    erpAi: "ERP + AI",
    newBadge: "ใหม่",
    services: "บริการ",
    work: "ผลงาน",
    pricing: "ราคา",
    about: "เกี่ยวกับเรา",
    contact: "ติดต่อ",
    messenger: "ทัก Messenger",
    links: {
      factoryAi: { label: "ERP + AI สำหรับโรงงาน", desc: "สต็อก การผลิต QC และ AI สรุปรายงาน" },
      erp: { label: "ERP นำเข้าและจัดจำหน่าย", desc: "ขาย จัดซื้อ คลังสินค้า และต้นทุนนำเข้า" },
      allServices: { label: "ระบบที่เราทำทั้งหมด", desc: "ระบบจอง CRM แดชบอร์ด และระบบ AI" },
      guide: { label: "ตัวอย่างขั้นตอน ERP", desc: "ดูเส้นทางเอกสารในระบบเดโมจริง" },
      showcase: { label: "ผลงานและเดโมทั้งหมด", desc: "เปิดลองใช้ระบบตัวอย่างได้ทันที" },
      caseStudies: { label: "กรณีศึกษา", desc: "รายละเอียดโปรเจกต์ที่เปิดใช้งานจริง" },
      clients: { label: "ลูกค้าของเรา", desc: "ธุรกิจที่เคยทำงานด้วย" },
      news: { label: "ข่าวและสื่อ", desc: "บทความที่พูดถึงทีม" },
      why: { label: "ทำไมต้องเรา", desc: "วิธีทำงานและสิ่งที่ส่งมอบ" },
      process: { label: "ขั้นตอนการทำงาน", desc: "ตั้งแต่วิเคราะห์จนถึงส่งมอบ" },
      profile: { label: "โปรไฟล์บริษัท", desc: "ข้อมูลทีมและช่องทางติดต่อ ดาวน์โหลดได้" },
    },
  },
  en: {
    erpAi: "ERP + AI",
    newBadge: "New",
    services: "Services",
    work: "Work",
    pricing: "Pricing",
    about: "About",
    contact: "Contact",
    messenger: "Messenger",
    links: {
      factoryAi: { label: "ERP + AI for factories", desc: "Stock, production, QC and AI summaries" },
      erp: { label: "Import & distribution ERP", desc: "Sales, purchasing, inventory and landed cost" },
      allServices: { label: "Everything we build", desc: "Booking, CRM, dashboards and AI systems" },
      guide: { label: "ERP workflow walkthrough", desc: "Follow the document chain in the live demo" },
      showcase: { label: "All work and demos", desc: "Open the example systems right away" },
      caseStudies: { label: "Case studies", desc: "Details of projects running live" },
      clients: { label: "Clients", desc: "Businesses we have worked with" },
      news: { label: "In the press", desc: "Articles about the team" },
      why: { label: "Why us", desc: "How we work and what we hand over" },
      process: { label: "Process", desc: "From analysis to handover" },
      profile: { label: "Company profile", desc: "Team details and contacts, downloadable" },
    },
  },
  zh: {
    erpAi: "ERP + AI",
    newBadge: "新",
    services: "服务",
    work: "作品",
    pricing: "价格",
    about: "关于我们",
    contact: "联系",
    messenger: "Messenger",
    links: {
      factoryAi: { label: "工厂 ERP + AI", desc: "库存、生产、质检与 AI 摘要" },
      erp: { label: "进口与分销 ERP", desc: "销售、采购、库存与到岸成本" },
      allServices: { label: "我们开发的全部系统", desc: "预约、CRM、仪表板与 AI 系统" },
      guide: { label: "ERP 流程示例", desc: "在演示系统中查看单据流程" },
      showcase: { label: "全部作品与演示", desc: "立即打开示例系统" },
      caseStudies: { label: "项目案例", desc: "已上线项目的详细介绍" },
      clients: { label: "客户", desc: "合作过的企业" },
      news: { label: "媒体报道", desc: "关于团队的文章" },
      why: { label: "为什么选择我们", desc: "工作方式与交付内容" },
      process: { label: "工作流程", desc: "从分析到交付" },
      profile: { label: "公司简介", desc: "团队信息与联系方式，可下载" },
    },
  },
};

export function navCopy(locale: Locale) {
  return COPY[locale];
}

/** Six top-level entries; three open a dropdown so every section stays one click away. */
export function navItems(locale: Locale): NavItem[] {
  const c = COPY[locale];
  const l = (key: keyof Copy["links"], href: string, isNew = false): NavLink => ({ href, ...c.links[key], isNew });
  return [
    { href: FACTORY_ERP_AI_PATH, label: c.erpAi, isNew: true },
    {
      href: "/#services",
      label: c.services,
      children: [
        l("factoryAi", FACTORY_ERP_AI_PATH, true),
        l("erp", ERP_SERVICE_PATH),
        l("allServices", "/#services"),
        l("guide", ERP_GUIDE_PATH),
      ],
    },
    {
      href: "/showcase",
      label: c.work,
      children: [l("showcase", "/showcase"), l("caseStudies", CASE_STUDIES_PATH), l("clients", "/#clients"), l("news", "/#news")],
    },
    { href: "/#pricing", label: c.pricing },
    {
      href: "/company-profile",
      label: c.about,
      children: [l("why", "/#why"), l("process", "/#process"), l("profile", "/company-profile")],
    },
    { href: "/contact", label: c.contact },
  ];
}

/** "/#news" → "news"; other paths have no in-page section. */
export function sectionIdOf(href: string) {
  return href.startsWith("/#") ? href.slice(2) : undefined;
}
