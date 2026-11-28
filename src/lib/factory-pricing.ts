import type { Locale } from "@/lib/i18n/config";

/*
 * Factory ERP + AI packages and the module-by-module comparison.
 * Prices are starting points in THB before VAT; every project is quoted
 * after reviewing the real workflow. AI model API fees are billed at cost.
 */

export type Cell = "inc" | "basic" | "ext" | "addon" | "no";
export type PackageId = "starter" | "core" | "smart" | "intelligent" | "enterprise";

export const PACKAGE_IDS: PackageId[] = ["starter", "core", "smart", "intelligent", "enterprise"];
export const RECOMMENDED: PackageId = "smart";

/** Price label per package; enterprise is a range. */
export const PACKAGE_PRICES: Record<PackageId, string> = {
  starter: "49,000",
  core: "149,000",
  smart: "349,000",
  intelligent: "690,000",
  enterprise: "1–3 ล้าน",
};

type Text = Record<Locale, string>;
type Row = { code: string; name: Text; cells: [Cell, Cell, Cell, Cell, Cell] };
type Group = { title: Text; rows: Row[] };

const t = (th: string, en: string, zh: string): Text => ({ th, en, zh });

export const MODULE_GROUPS: Group[] = [
  {
    title: t("ข้อมูลหลักและงานขาย", "Master data and sales", "主数据与销售"),
    rows: [
      { code: "M01", name: t("ข้อมูลหลัก ลูกค้า สินค้า วัตถุดิบ และเครื่องจักร", "Customers, products, materials and machines", "客户、产品、原材料与设备主数据"), cells: ["inc", "inc", "inc", "inc", "inc"] },
      { code: "M02", name: t("ใบเสนอราคาและใบสั่งขาย", "Quotations and sales orders", "报价单与销售订单"), cells: ["no", "inc", "inc", "inc", "inc"] },
      { code: "M03", name: t("คำนวณต้นทุนและตั้งราคา", "Costing and pricing", "成本核算与定价"), cells: ["no", "basic", "inc", "inc", "inc"] },
    ],
  },
  {
    title: t("คลังสินค้าและจัดซื้อ", "Inventory and purchasing", "库存与采购"),
    rows: [
      { code: "M04", name: t("สต็อกวัตถุดิบและสินค้า สแกนบาร์โค้ด", "Raw material and product stock with barcodes", "原材料与成品库存（条码）"), cells: ["basic", "inc", "ext", "ext", "ext"] },
      { code: "M05", name: t("จัดซื้อ PR / PO และลำดับอนุมัติ", "Purchase requests, POs and approvals", "请购单、采购单与审批"), cells: ["no", "inc", "inc", "inc", "inc"] },
      { code: "M06", name: t("แจ้งเตือนวัตถุดิบใกล้หมด", "Low-stock alerts", "库存不足提醒"), cells: ["basic", "basic", "inc", "ext", "ext"] },
    ],
  },
  {
    title: t("การผลิตและคุณภาพ", "Production and quality", "生产与质量"),
    rows: [
      { code: "M07", name: t("สูตรการผลิต (BOM) และใบสั่งผลิต", "Bills of materials and production orders", "物料清单（BOM）与生产订单"), cells: ["no", "basic", "inc", "inc", "inc"] },
      { code: "M08", name: t("บอร์ดติดตามงานผลิตทุกขั้นตอน", "Production board for every stage", "全流程生产看板"), cells: ["no", "basic", "inc", "inc", "inc"] },
      { code: "M09", name: t("วางแผนและจัดคิวตามกำลังการผลิต", "Planning and capacity-based scheduling", "按产能计划与排程"), cells: ["no", "no", "basic", "inc", "ext"] },
      { code: "M10", name: t("ตรวจคุณภาพ QC ของเสีย และงานแก้ไข", "QC, scrap and rework", "质检、废品与返工"), cells: ["no", "no", "inc", "inc", "inc"] },
      { code: "M11", name: t("ซ่อมบำรุงและสถานะเครื่องจักร", "Maintenance and machine status", "设备维护与状态"), cells: ["no", "no", "no", "inc", "inc"] },
    ],
  },
  {
    title: t("รายงานและ AI", "Reporting and AI", "报表与 AI"),
    rows: [
      { code: "M12", name: t("แดชบอร์ดผู้บริหาร", "Executive dashboard", "管理层仪表板"), cells: ["basic", "basic", "inc", "inc", "ext"] },
      { code: "M13", name: t("AI สรุปรายงาน (Claude / GPT / Gemini)", "AI report summaries (Claude / GPT / Gemini)", "AI 报表摘要（Claude / GPT / Gemini）"), cells: ["no", "no", "inc", "inc", "inc"] },
      { code: "M14", name: t("AI แจ้งเตือนและตอบคำถามจากข้อมูลในระบบ", "AI alerts and answers from system data", "AI 提醒与基于系统数据的问答"), cells: ["no", "no", "no", "inc", "inc"] },
      { code: "M15", name: t("AI ช่วยร่างเอกสาร ให้คนตรวจก่อนใช้", "AI document drafts, reviewed before use", "AI 起草文件，使用前人工审核"), cells: ["no", "no", "no", "inc", "inc"] },
    ],
  },
  {
    title: t("แพลตฟอร์ม", "Platform", "平台"),
    rows: [
      { code: "M16", name: t("สิทธิ์ผู้ใช้และประวัติการแก้ไข", "User roles and audit history", "用户权限与修改记录"), cells: ["inc", "inc", "inc", "inc", "inc"] },
      { code: "M17", name: t("นำเข้าข้อมูลเดิมจาก Excel", "Import existing Excel data", "导入原有 Excel 数据"), cells: ["basic", "inc", "inc", "inc", "inc"] },
      { code: "M18", name: t("ใช้งานบนมือถือและแท็บเล็ต", "Works on phones and tablets", "支持手机与平板"), cells: ["inc", "inc", "inc", "inc", "inc"] },
      { code: "M19", name: t("เชื่อมต่อระบบเดิมหรือโปรแกรมบัญชี (API)", "Connect existing or accounting systems (API)", "连接现有系统或会计软件（API）"), cells: ["no", "no", "addon", "inc", "ext"] },
      { code: "M20", name: t("หลายโรงงานหรือหลายสาขา", "Multiple plants or branches", "多工厂或多分支"), cells: ["no", "no", "no", "addon", "inc"] },
      { code: "M21", name: t("ติดตั้งบนเซิร์ฟเวอร์ของบริษัท (On-premise)", "Install on your own servers (on-premise)", "部署在企业自有服务器"), cells: ["no", "no", "no", "addon", "inc"] },
    ],
  },
];

type PackageCopy = { name: string; tagline: string; users: string; timeline: string; highlights: string[] };

type PricingCopy = {
  tag: string;
  title: string;
  lead: string;
  from: string;
  currency: string;
  recommended: string;
  quote: string;
  compareTitle: string;
  moduleColumn: string;
  usersLabel: string;
  timelineLabel: string;
  timelineShort: string;
  legend: Record<Cell, string>;
  notes: string[];
  packages: Record<PackageId, PackageCopy>;
};

export const factoryPricingCopy: Record<Locale, PricingCopy> = {
  th: {
    tag: "แพ็กเกจและราคา",
    title: "เริ่มจากส่วนที่จำเป็น แล้วค่อยขยาย",
    lead: "ราคาเริ่มต้นสำหรับประเมินงบ ราคาจริงขึ้นกับขั้นตอนงาน จำนวนผู้ใช้ และการเชื่อมต่อ ทีมจะวิเคราะห์ธุรกิจก่อนเสนอราคาทุกครั้ง",
    from: "เริ่มต้น",
    currency: "บาท",
    recommended: "โรงงาน SME เลือกบ่อย",
    quote: "ขอใบเสนอราคา",
    compareTitle: "เปรียบเทียบขอบเขตแต่ละแพ็กเกจ รายโมดูล",
    moduleColumn: "โมดูล",
    usersLabel: "ผู้ใช้งาน",
    timelineLabel: "ระยะเวลาโดยประมาณ",
    timelineShort: "ระยะเวลา",
    legend: { inc: "รวม", basic: "พื้นฐาน", ext: "ขยาย", addon: "เสริม", no: "ไม่รวม" },
    notes: [
      "ราคายังไม่รวมภาษีมูลค่าเพิ่ม",
      "ค่า API ของโมเดล AI (Claude / GPT / Gemini) คิดตามการใช้งานจริง แยกจากค่าพัฒนา",
      "ค่าเซิร์ฟเวอร์และแพ็กเกจดูแลหลังส่งมอบ ตกลงแยกเป็นรายเดือนหรือรายปี",
      "“พื้นฐาน” คือฟังก์ชันหลักที่ใช้งานได้ทันที “ขยาย” คือปรับให้รองรับเงื่อนไขเฉพาะ “เสริม” คือเพิ่มได้ตามต้องการ",
    ],
    packages: {
      starter: { name: "Starter", tagline: "เริ่มเก็บสต็อกเข้าระบบ", users: "ไม่เกิน 5 คน", timeline: "3–4 สัปดาห์", highlights: ["สต็อกและบาร์โค้ด 1 คลัง", "แจ้งเตือนของใกล้หมด", "แดชบอร์ดพื้นฐาน"] },
      core: { name: "Core", tagline: "ขาย ซื้อ คลัง ในระบบเดียว", users: "ไม่เกิน 15 คน", timeline: "6–8 สัปดาห์", highlights: ["ใบเสนอราคาและใบสั่งขาย", "จัดซื้อ PR / PO และอนุมัติ", "ใบสั่งผลิตพื้นฐาน"] },
      smart: { name: "Smart", tagline: "ERP โรงงานพร้อม AI สรุปรายงาน", users: "ไม่เกิน 40 คน", timeline: "2–3 เดือน", highlights: ["BOM ใบสั่งผลิต และบอร์ดงานผลิต", "QC ต้นทุน และแดชบอร์ดผู้บริหาร", "AI สรุปรายงานจากข้อมูล ERP"] },
      intelligent: { name: "Intelligent", tagline: "AI ช่วยงานเต็มรูปแบบ", users: "ไม่เกิน 100 คน", timeline: "3–5 เดือน", highlights: ["จัดคิวตามกำลังการผลิต", "ซ่อมบำรุงเครื่องจักร", "AI แจ้งเตือน ตอบคำถาม และร่างเอกสาร"] },
      enterprise: { name: "Enterprise", tagline: "หลายโรงงาน ปรับแต่งเต็มรูปแบบ", users: "ตามขอบเขต", timeline: "6–12 เดือน", highlights: ["หลายโรงงานหรือหลายสาขา", "เชื่อมระบบเดิมและโปรแกรมบัญชี", "ติดตั้งบนเซิร์ฟเวอร์ของบริษัทได้"] },
    },
  },
  en: {
    tag: "Packages and pricing",
    title: "Start with what you need, then expand",
    lead: "Starting prices for budgeting. The final quote depends on your workflow, users and integrations; we analyse the business before every quote.",
    from: "From",
    currency: "THB",
    recommended: "Popular with SME factories",
    quote: "Request a quote",
    compareTitle: "Module-by-module comparison",
    moduleColumn: "Module",
    usersLabel: "Users",
    timelineLabel: "Typical timeline",
    timelineShort: "Timeline",
    legend: { inc: "Included", basic: "Basic", ext: "Extended", addon: "Add-on", no: "Not included" },
    notes: [
      "Prices exclude VAT.",
      "AI model API fees (Claude / GPT / Gemini) are billed on actual usage, separate from development.",
      "Hosting and post-launch support are agreed separately, monthly or yearly.",
      "“Basic” is the core function ready to use; “Extended” adapts it to specific rules; “Add-on” can be added when needed.",
    ],
    packages: {
      starter: { name: "Starter", tagline: "Put your stock into a system", users: "Up to 5", timeline: "3–4 weeks", highlights: ["Stock and barcodes, one warehouse", "Low-stock alerts", "Basic dashboard"] },
      core: { name: "Core", tagline: "Sales, purchasing and stock in one place", users: "Up to 15", timeline: "6–8 weeks", highlights: ["Quotations and sales orders", "PR / PO with approvals", "Basic production orders"] },
      smart: { name: "Smart", tagline: "Factory ERP with AI report summaries", users: "Up to 40", timeline: "2–3 months", highlights: ["BOM, production orders and board", "QC, costing and executive dashboard", "AI summaries from ERP data"] },
      intelligent: { name: "Intelligent", tagline: "Full AI assistance", users: "Up to 100", timeline: "3–5 months", highlights: ["Capacity-based scheduling", "Machine maintenance", "AI alerts, answers and document drafts"] },
      enterprise: { name: "Enterprise", tagline: "Multi-plant, fully tailored", users: "By scope", timeline: "6–12 months", highlights: ["Multiple plants or branches", "Connect existing and accounting systems", "On-premise installation available"] },
    },
  },
  zh: {
    tag: "套餐与价格",
    title: "先做必要部分，再逐步扩展",
    lead: "起步价供预算参考。最终报价取决于工作流程、用户数量与系统集成，每次报价前我们都会先分析业务。",
    from: "起",
    currency: "泰铢",
    recommended: "中小工厂常选",
    quote: "索取报价",
    compareTitle: "各套餐模块对比",
    moduleColumn: "模块",
    usersLabel: "用户数",
    timelineLabel: "预计周期",
    timelineShort: "周期",
    legend: { inc: "包含", basic: "基础", ext: "扩展", addon: "可选", no: "不含" },
    notes: [
      "价格不含增值税。",
      "AI 模型（Claude / GPT / Gemini）API 费用按实际用量另计。",
      "服务器与交付后维护按月或按年另行约定。",
      "“基础”为可直接使用的核心功能；“扩展”为按特定规则定制；“可选”可按需增加。",
    ],
    packages: {
      starter: { name: "Starter", tagline: "把库存放进系统", users: "最多 5 人", timeline: "3–4 周", highlights: ["单仓库存与条码", "库存不足提醒", "基础仪表板"] },
      core: { name: "Core", tagline: "销售、采购、库存一体化", users: "最多 15 人", timeline: "6–8 周", highlights: ["报价单与销售订单", "请购单 / 采购单与审批", "基础生产订单"] },
      smart: { name: "Smart", tagline: "工厂 ERP + AI 报表摘要", users: "最多 40 人", timeline: "2–3 个月", highlights: ["BOM、生产订单与看板", "质检、成本与管理仪表板", "基于 ERP 数据的 AI 摘要"] },
      intelligent: { name: "Intelligent", tagline: "全面 AI 辅助", users: "最多 100 人", timeline: "3–5 个月", highlights: ["按产能排程", "设备维护", "AI 提醒、问答与文件起草"] },
      enterprise: { name: "Enterprise", tagline: "多工厂，全面定制", users: "按范围", timeline: "6–12 个月", highlights: ["多工厂或多分支", "连接现有系统与会计软件", "可本地部署"] },
    },
  },
};

/** Localised price label; the enterprise range reads naturally in each language. */
export function priceLabel(id: PackageId, locale: Locale) {
  if (id !== "enterprise") return PACKAGE_PRICES[id];
  return locale === "th" ? "1–3 ล้าน" : locale === "en" ? "1M–3M" : "100万–300万";
}
