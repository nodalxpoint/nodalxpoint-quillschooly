import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import Faq from "@/components/home/Faq";
import Cta from "@/components/home/Cta";

export const metadata = pageMeta({
  title: "School ERP FAQs: Pricing, WhatsApp and Setup",
  description: "Answers about QuillSchool school ERP: modules, pricing, minimum billing, WhatsApp credits, absence alerts, SMS, roles, UDISE+, fee payments, backup and demos.",
  path: "/resources/faqs",
});

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="Resources" title="Frequently asked questions" text="Can't find your answer? Call or WhatsApp us, and we'll help." crumbs={[{ label: "Resources" }, { label: "FAQs" }]} />
      <Faq heading={false} more={false} />
      <Cta />
    </>
  );
}
