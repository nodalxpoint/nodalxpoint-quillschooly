export default function SectionHead({ eyebrow, title, text, center = false, as: H = "h2", children }) {
  return (
    <div className={"shead" + (center ? " shead--center" : "") + (children ? " shead--row" : "")}>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <H data-reveal>{title}</H>
        {text && <p className="lead">{text}</p>}
      </div>
      {children}
    </div>
  );
}
