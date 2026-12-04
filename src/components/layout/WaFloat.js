import { waLink } from "@/data/site";
import Icon from "@/components/ui/Icon";

export default function WaFloat() {
  return (
    <a className="wafloat" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
      <Icon name="whatsapp" size={28} />
    </a>
  );
}
