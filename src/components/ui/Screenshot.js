import Image from "next/image";
import { SHOTS } from "@/data/site";

// Real product screenshot in a simple browser frame. `id` is a key of SHOTS in site.js.
export default function Screenshot({ id, priority = false, caption = true }) {
  const s = SHOTS[id];
  return (
    <figure className="shot" data-reveal>
      <div className="shot__bar" aria-hidden="true"><i /><i /><i /><span>{s.url}</span></div>
      <Image src={s.src} width={s.w} height={s.h} alt={s.alt} priority={priority} sizes="(max-width: 1240px) 92vw, 1200px" />
      {caption && <figcaption className="mock-note">{s.caption}</figcaption>}
    </figure>
  );
}
