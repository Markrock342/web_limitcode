"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import dashboard from "../../../public/showcase/erp/dashboard.jpg";
import phoneDashboard from "../../../public/showcase/erp/phone-dashboard.jpg";
import phoneProduction from "../../../public/showcase/erp/phone-production.jpg";
import phonePurchase from "../../../public/showcase/erp/phone-purchase.jpg";
import phoneQc from "../../../public/showcase/erp/phone-qc.jpg";
import phoneSales from "../../../public/showcase/erp/phone-sales.jpg";
import phoneStock from "../../../public/showcase/erp/phone-stock.jpg";
import production from "../../../public/showcase/erp/production.jpg";
import purchase from "../../../public/showcase/erp/purchase.jpg";
import qc from "../../../public/showcase/erp/qc.jpg";
import sales from "../../../public/showcase/erp/sales.jpg";
import stock from "../../../public/showcase/erp/stock.jpg";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { Locale } from "@/lib/i18n/config";
import { FACTORY_ERP_AI_DEMO } from "@/lib/factory-erp-ai";
import { Icon } from "@/components/Icon";
import { PhoneTabs } from "@/components/PhoneTabs";
import { Container, SectionHeading } from "@/components/ui";

/**
 * Screens in the order work moves through a factory, always shown whole.
 * Phones get the ERP's own phone layout, because a desktop screen shrunk to 340px cannot be read.
 */
const SCREENS: { wide: StaticImageData; phone: StaticImageData }[] = [
  { wide: sales, phone: phoneSales },
  { wide: purchase, phone: phonePurchase },
  { wide: stock, phone: phoneStock },
  { wide: production, phone: phoneProduction },
  { wide: qc, phone: phoneQc },
  { wide: dashboard, phone: phoneDashboard },
];

type Step = { name: string; text: string; alt: string };
const COPY: Record<Locale, { tag: string; title: string; body: string; demo: string; steps: Step[] }> = {
  th: {
    tag: "งานในโรงงาน",
    title: "ทุกแผนกทำงานต่อกัน ในระบบเดียว",
    body: "ฝ่ายขายเปิดออเดอร์ จัดซื้อ คลัง และฝ่ายผลิตทำงานต่อจากข้อมูลชุดเดียวกัน ไม่ต้องส่งไฟล์หรือพิมพ์ซ้ำ",
    demo: "ลองกดเองในเดโม",
    steps: [
      { name: "ขาย", text: "เปิดใบสั่งขายต่อจากใบเสนอราคา แล้วเห็นทันทีว่าสินค้าตัวไหนไม่พอส่ง", alt: "ใบสั่งขายที่แจ้งว่าสินค้าไม่พอส่งหนึ่งรายการ" },
      { name: "จัดซื้อ", text: "ออกใบสั่งซื้อถึงผู้ขาย ตามได้ว่ารออนุมัติ รอรับของ หรือรับครบแล้ว", alt: "ใบสั่งซื้อพร้อมแถบสถานะการรับของ" },
      { name: "คลังสินค้า", text: "สแกนบาร์โค้ดรับเข้าและเบิกจ่าย วัตถุดิบต่ำกว่าจุดสั่งซื้อเมื่อไร ระบบบอกก่อนของหมด", alt: "รายการวัตถุดิบที่ระบุตัวที่ต่ำกว่าจุดสั่งซื้อ" },
      { name: "ผลิต", text: "บอร์ดใบสั่งผลิตแยกตามสถานะ ใบไหนด่วนหรือเลยกำหนด เห็นจากหน้าเดียว", alt: "บอร์ดงานผลิตแยกตามสถานะ" },
      { name: "ตรวจคุณภาพ", text: "บันทึกผลตรวจ จำนวนของเสีย และสาเหตุ ผูกกับใบสั่งผลิตทุกใบ", alt: "ผลตรวจคุณภาพย้อนหลังของแต่ละใบสั่งผลิต" },
      { name: "ผู้บริหาร", text: "เปิดมาเจอเรื่องที่ต้องจัดการก่อน โดยผู้ช่วย AI สรุปจากข้อมูลในระบบ", alt: "หน้าภาพรวมที่ AI สรุปเรื่องที่ต้องจัดการ" },
    ],
  },
  en: {
    tag: "Across departments",
    title: "Work moves through every department in one system",
    body: "Sales opens the order, then purchasing, the warehouse and production carry on from the same data. No files to pass around, nothing typed twice.",
    demo: "Click through the demo",
    steps: [
      { name: "Sales", text: "Turn a quotation into a sales order and see at once which items are short.", alt: "A sales order warning that one item is short" },
      { name: "Purchasing", text: "Issue the purchase order and follow it from approval to goods received.", alt: "A purchase order with its receiving status" },
      { name: "Warehouse", text: "Scan barcodes in and out. Materials below the reorder point are flagged before they run out.", alt: "Materials list flagging items below the reorder point" },
      { name: "Production", text: "Work orders sit on a board by status, so urgent and overdue jobs stand out on one page.", alt: "Production board grouped by status" },
      { name: "Quality", text: "Record results, reject counts and causes against every work order.", alt: "Inspection history for each work order" },
      { name: "Management", text: "Open the day on what needs a decision, summarised by the AI assistant from live records.", alt: "Overview where AI lists what needs attention" },
    ],
  },
  zh: {
    tag: "跨部门协作",
    title: "业务流经每个部门，都在同一套系统里",
    body: "销售开单后，采购、仓库和生产用同一份数据继续处理，不用传文件，也不用重复录入。",
    demo: "在演示系统中试用",
    steps: [
      { name: "销售", text: "由报价单生成销售订单，立即看到哪些商品库存不足。", alt: "提示一项商品不足的销售订单" },
      { name: "采购", text: "向供应商开采购单，跟踪审批、待收货到全部收货。", alt: "显示收货状态的采购单" },
      { name: "仓库", text: "扫码入库和领料，低于再订货点的物料会提前提醒。", alt: "标出低于再订货点的物料清单" },
      { name: "生产", text: "工单按状态排在看板上，加急和逾期的一页看清。", alt: "按状态分组的生产看板" },
      { name: "质检", text: "检验结果、不良数量和原因都关联到对应工单。", alt: "各工单的质检记录" },
      { name: "管理层", text: "一打开就看到要先处理的事，由 AI 助手根据系统数据汇总。", alt: "由 AI 汇总待处理事项的总览" },
    ],
  },
};

const PHONE = "(max-width: 47.99rem)";

export function OrderFlow() {
  const { locale } = useLocale();
  const copy = COPY[locale] ?? COPY.th;
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const phone = window.matchMedia(PHONE);
    let observer: IntersectionObserver | undefined;
    const watch = () => {
      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.flowStep));
        },
        // phones swipe sideways: active = crosses the middle of the row; wider: crosses the middle line of the window
        phone.matches ? { root: list, rootMargin: "0px -50% 0px -50%" } : { rootMargin: "-50% 0px -50% 0px" },
      );
      for (const step of list.children) observer.observe(step);
    };
    watch();
    phone.addEventListener("change", watch);
    return () => {
      phone.removeEventListener("change", watch);
      observer?.disconnect();
    };
  }, []);

  const show = (index: number) => {
    const list = listRef.current;
    const step = list?.children[index] as HTMLElement | undefined;
    if (!list || !step) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ left: step.offsetLeft - (list.clientWidth - step.offsetWidth) / 2, behavior: still ? "instant" : "smooth" });
  };

  return (
    <section id="order-flow" data-analytics-region="order_flow" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading tag={copy.tag} title={copy.title} body={copy.body} />

        <PhoneTabs label={copy.title} items={copy.steps.map((step) => step.name)} active={active} onSelect={show} className="mt-7" />

        <div className="mt-4 md:mt-12 lg:mt-0 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,9fr)] lg:gap-14">
          <ol
            ref={listRef}
            className="flow-rail no-scrollbar relative -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-10 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:gap-14 md:overflow-visible md:p-0 lg:block"
            style={{ "--flow-progress": (active + 1) / SCREENS.length } as React.CSSProperties}
          >
            {copy.steps.map((step, i) => (
              <li key={step.name} data-flow-step={i} className="w-[86%] shrink-0 snap-center md:w-auto md:pl-6 lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:pl-9">
                <h3 className={`flow-step hidden font-display md:block text-2xl font-bold lg:text-[2rem] ${i === active ? "text-brand-600" : "text-ink lg:text-slate-500"}`}>
                  {step.name}
                </h3>
                <p className={`flow-step min-h-[5.25rem] max-w-md text-pretty text-[17px] leading-relaxed md:mt-3 md:min-h-0 md:text-lg ${i === active ? "text-ink" : "text-slate-600"}`}>{step.text}</p>
                <div className="device device-tablet mt-3 md:mt-6 lg:hidden">
                  <Image src={SCREENS[i].phone} alt={step.alt} sizes="(min-width:768px) 1px, 92vw" className="md:hidden!" />
                  <Image src={SCREENS[i].wide} alt={step.alt} sizes="(min-width:1024px) 1px, (min-width:768px) 92vw, 1px" className="hidden! md:block! lg:hidden!" />
                </div>
              </li>
            ))}
          </ol>

          <div data-flow-stage className="hidden lg:mr-[clamp(-10rem,calc((72rem-100vw)/2+2rem),0rem)] lg:sticky lg:top-[calc(50vh+var(--header-h)/2-min(18vw,37vh))] lg:block lg:self-start">
            <div className="device device-monitor max-w-[calc(112vh+22px)]">
              <div className="relative aspect-16/10 w-full overflow-hidden rounded-[10px] bg-white">
                {SCREENS.map(({ wide }, i) => (
                  <div
                    key={i}
                    data-flow-screen={i}
                    data-shown={i <= active || undefined}
                    data-active={i === active || undefined}
                    aria-hidden={i !== active}
                    className="flow-screen"
                  >
                    <Image src={wide} alt={copy.steps[i].alt} sizes="(min-width:1024px) 62vw, 1px" className="h-auto w-full" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <a
          href={FACTORY_ERP_AI_DEMO}
          data-track-event="work_open"
          data-track-source="order_flow"
          data-track-item="erp-ai"
          data-track-kind="demo"
          className="group mt-2 inline-flex min-h-12 md:mt-12 items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30 lg:mt-4"
        >
          {copy.demo}
          <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </Container>
    </section>
  );
}
