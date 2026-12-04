import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/ui/LegalPage";
import { PRIVACY } from "@/data/legal";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How NodalXpoint handles information on the QuillSchool website and in the QuillSchool school ERP: demo requests, school records, WhatsApp alerts and your rights.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <LegalPage doc={PRIVACY} crumb="Privacy Policy" />;
}
