import { CP_COVER } from "@/lib/profile";
import { pageMetadata } from "@/lib/seo";
import { CompanyProfileDoc } from "./CompanyProfileDoc";
import "./company-profile.css";

export const metadata = pageMetadata({
  title: "Company Profile — LIMIT CODE STUDIO",
  description: CP_COVER.description,
  path: "/company-profile",
});

export default function CompanyProfilePage() {
  return <CompanyProfileDoc />;
}
