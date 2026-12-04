import Link from "next/link";
import { PLANS } from "@/data/site";
import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";
import PlanCards from "@/components/pricing/PlanCards";

export default function PricingTeaser() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead center eyebrow="Subscription plans" title="Simple pricing. Choose your plan." text={`Every plan includes all of QuillSchool, priced per active student. From ₹${PLANS[0].price} per student per month.`} />
        <PlanCards compact />
        <p className="faq__more"><Link href="/pricing" className="link">Full comparison and cost calculator <Icon name="arrow" size={16} /></Link></p>
      </div>
    </section>
  );
}
