import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/ui/LegalPage";
import { TERMS } from "@/data/legal";

export const metadata = pageMeta({
  title: "Terms of Service",
  description: "Terms for using QuillSchool school ERP by NodalXpoint: plans and per-student billing, WhatsApp credits, your school's data, acceptable use, support and liability.",
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPage doc={TERMS} crumb="Terms of Service" />;
}
