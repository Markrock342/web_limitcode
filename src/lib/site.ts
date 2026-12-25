export const LINE_ID = "@026iaomj";
// LINE OA add-friend link (the @ must be URL-encoded)
export const LINE_URL = "https://line.me/R/ti/p/%40026iaomj";
/** Messenger for the Limitcode Studio page (page ID 1102870896248239 redirects to this profile ID). */
export const MESSENGER_URL = "https://m.me/61590787370304";

export const CONTACT = {
  person: "Mark Kitti",
  personThai: "คุณ Mark",
  role: "Project Manager",
  phoneDisplay: "084-265-2544",
  phoneHref: "tel:+66842652544",
  email: "limitcodestudio@gmail.com",
  emailHref: "mailto:limitcodestudio@gmail.com",
  salesEmail: "salelimitcode@gmail.com",
  salesEmailHref: "mailto:salelimitcode@gmail.com",
  // Personal profiles are intentionally not linked; the brand page is the only Facebook link.
  pageFacebookHref: "https://www.facebook.com/profile.php?id=61590787370304",
  pageFacebookLabel: "LIMIT CODE STUDIO",
  pageFacebookName: "เพจทางการ LIMIT CODE STUDIO",
} as const;

/**
 * แถบโปรบนสุดของเว็บ (ข้อความอยู่ใน messages → promo)
 * แถบหายเองหลังเวลานี้ — ตั้งเป็น null เพื่อปิดทันที
 */
export const PROMO_ENDS_AT: string | null = "2026-10-31T23:59:59+07:00";

export function isPromoActive(now = Date.now()): boolean {
  return PROMO_ENDS_AT !== null && now < Date.parse(PROMO_ENDS_AT);
}

export const BRAND = {
  name: "LIMIT CODE STUDIO",
  short: "LIMIT CODE",
  tagline: "ทีมพัฒนา ERP + AI สำหรับองค์กรและโรงงาน",
};

export type IconName =
  | "globe"
  | "cart"
  | "coffee"
  | "calendar"
  | "dashboard"
  | "rocket"
  | "spark"
  | "chat"
  | "check"
  | "arrow"
  | "shield"
  | "layers"
  | "heart"
  | "home";

export type Service = {
  id: string;
  icon: IconName;
  title: string;
  desc: string;
  points: string[];
  accent: string; // tailwind gradient classes
};

export const SERVICES: Service[] = [
  {
    id: "booking",
    icon: "calendar",
    title: "ระบบจองและบริหารคิว",
    desc: "จองหลายทรัพยากร ตารางเวลา สมาชิก และแอดมินจัดการคิวในที่เดียว แทนการจองผ่านแชท",
    points: ["ตารางหลายคอร์ท / หลายห้อง", "สมาชิก + แนบสลิป", "เชื่อม LINE OA", "Admin จัดการคิว"],
    accent: "from-sky-500 to-cyan-500",
  },
  {
    id: "crm",
    icon: "layers",
    title: "CRM / Job Order / ทีมหน้างาน",
    desc: "จากใบเสนอราคาถึงงานหน้าสนาม — ติดตามสถานะ ทีม และปฏิทินงานใน workflow เดียว",
    points: ["ลูกค้า + Quotation", "Job Order / Calendar", "ทีมหน้างาน", "Dashboard สรุปงาน"],
    accent: "from-emerald-500 to-teal-500",
  },
  {
    id: "dashboard",
    icon: "dashboard",
    title: "Admin Dashboard และระบบสมาชิก",
    desc: "หลังบ้านที่ผู้บริหารและทีมใช้จริง ดูรายงาน จัดการสิทธิ์ และบันทึกการชำระเงิน",
    points: ["Role / Permission", "สมาชิกและชำระเงิน", "รายงานสรุป", "Audit / ประวัติการใช้งาน"],
    accent: "from-indigo-500 to-violet-500",
  },
  {
    id: "ai",
    icon: "spark",
    title: "ระบบ AI สำหรับธุรกิจ",
    desc: "เชื่อม AI เข้า workflow จริง เช่น credit/quota, persona, CMS และแพ็กเกจ Free / Pro",
    points: ["AI integration", "Credit / Quota", "Prompt / Persona", "Admin CMS"],
    accent: "from-fuchsia-500 to-violet-600",
  },
];

export const WHY: { id: "workflow" | "real" | "modules" | "handover" | "sme"; icon: IconName; title: string; desc: string }[] = [
  {
    id: "workflow",
    icon: "spark",
    title: "วาง workflow ก่อนเขียนโค้ด",
    desc: "เราเก็บ Requirement วาด Scope Map และล็อกขอบเขตให้ชัดก่อนลงมือ ไม่รับทำตามสั่งอย่างเดียว",
  },
  {
    id: "real",
    icon: "layers",
    title: "สร้างระบบที่ทีมใช้ได้จริง",
    desc: "โฟกัส Web App และหลังบ้านสำหรับธุรกิจบริการ — จองคิว CRM Job Order Dashboard AI",
  },
  {
    id: "modules",
    icon: "rocket",
    title: "เริ่มจากโมดูลที่จำเป็น แล้วต่อยอด",
    desc: "ส่งมอบส่วนที่สร้างมูลค่าก่อน แล้วขยายฟีเจอร์ตามการใช้งานจริง ไม่บloat ตั้งแต่วันแรก",
  },
  {
    id: "handover",
    icon: "shield",
    title: "ส่งมอบของที่ใช้ได้ ไม่ใช่แค่ไฟล์โค้ด",
    desc: "ทำงานเป็นขั้นตอนชัดเจน — มี Demo รายสัปดาห์ UAT Handover และแพ็กเกจดูแลต่อหลังขึ้นระบบ",
  },
  {
    id: "sme",
    icon: "heart",
    title: "เหมาะกับ SME ที่ยังพึ่ง LINE + Excel",
    desc: "เราเข้าใจงานที่กระจัดกระจาย และช่วยรวมเป็นระบบเดียวที่ทีมและผู้บริหารใช้ร่วมกันได้",
  },
];

export const PROCESS: { step: string; title: string; desc: string }[] = [
  {
    step: "01",
    title: "คุย Requirement และ Workflow",
    desc: "ทำความเข้าใจปัญหาเดิม กลุ่มผู้ใช้ และเป้าหมายธุรกิจ แล้ววาด flow ให้เห็นภาพ",
  },
  {
    step: "02",
    title: "Scope Map และประเมินราคา",
    desc: "ล็อกขอบเขต โมดูล และความเสี่ยงให้ชัด ก่อนออก Proposal และสัญญา",
  },
  {
    step: "03",
    title: "ออกแบบ UX/UI",
    desc: "ออกแบบหน้าจอฝั่งลูกค้าและแอดมินให้เห็นภาพก่อนลงมือพัฒนา",
  },
  {
    step: "04",
    title: "พัฒนา Demo รายสัปดาห์",
    desc: "ส่งความคืบหน้าเป็นรอบ ทดสอบร่วมกัน และปรับตาม feedback ก่อน UAT",
  },
  {
    step: "05",
    title: "Deploy Handover และดูแลต่อ",
    desc: "ขึ้นระบบจริง ส่งมอบ พร้อม Warranty / Maintenance ตามแพ็กเกจที่ตกลง",
  },
];

/** สถานการณ์จริงที่ลูกค้าเจอ — ใช้แทน “รับทำเว็บทุกชนิด” */
export const USE_CASES: { id: "chat" | "excel" | "status" | "dashboard" | "ai"; icon: IconName; title: string; desc: string }[] = [
  {
    id: "chat",
    icon: "chat",
    title: "ยังจองคิวผ่านแชทและโทรศัพท์",
    desc: "ลูกค้าทัก LINE ทีมตอบช้า คิวชนกัน — เราเปลี่ยนเป็นระบบจองตารางที่ลูกค้าจองเองได้",
  },
  {
    id: "excel",
    icon: "layers",
    title: "ทีมใช้ Excel หลายไฟล์",
    desc: "ข้อมูลลูกค้า ออเดอร์ และงานหน้าสนามกระจัดกระจาย — รวมเป็น CRM / Job Order ในที่เดียว",
  },
  {
    id: "status",
    icon: "rocket",
    title: "ลูกค้าไม่รู้สถานะงาน",
    desc: "ถามซ้ำ ติดตามยาก — ใส่สถานะงาน ปฏิทิน และแจ้งเตือนให้ทุกฝ่ายเห็นตรงกัน",
  },
  {
    id: "dashboard",
    icon: "dashboard",
    title: "ผู้บริหารไม่มี Dashboard",
    desc: "ตัดสินใจจากความรู้สึก — สร้างรายงานสรุปยอดจอง งาน และรายได้แบบเรียลไทม์",
  },
  {
    id: "ai",
    icon: "spark",
    title: "อยากใช้ AI แต่ยังไม่มีระบบรองรับ",
    desc: "ไม่ใช่แค่ติด ChatGPT — วาง credit, persona, CMS และแพ็กเกจให้ขายและดูแลต่อได้",
  },
];

export type Client = {
  name: string;
  logo: string;
  url: string;
  width: number;
  height: number;
};

export const CLIENTS: Client[] = [
  {
    name: "NurseGo",
    logo: "/clients/nursego.png",
    url: "https://www.nursego.co/",
    width: 260,
    height: 88,
  },
  {
    name: "Horasard",
    logo: "/clients/horasard.png",
    url: "https://horasard.com/",
    width: 720,
    height: 175,
  },
  {
    name: "Sirikanchana",
    logo: "/clients/sirikanchana.png",
    url: "https://sirikanchana.com/",
    width: 562,
    height: 720,
  },
  {
    name: "สมบัติทัวร์",
    logo: "/clients/sombattour.png",
    url: "https://www.sombattour.com/",
    width: 130,
    height: 43,
  },
  {
    name: "Marketimes Asia",
    logo: "/clients/marketimes-asia.png",
    url: "https://marketimesasia.com/",
    width: 240,
    height: 30,
  },
  {
    name: "ASIA EXTRA",
    logo: "/clients/asia-extra.png",
    url: "https://asiaextra.xyz/",
    width: 497,
    height: 128,
  },
  {
    name: "Insider Game Thailand",
    logo: "/clients/insider.png",
    url: "https://insider-th.me/",
    width: 969,
    height: 117,
  },
];
