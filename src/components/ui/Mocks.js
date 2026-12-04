// Illustrative product screens drawn in HTML/CSS. Data comes from MOCK in site.js.
import { MOCK, ACCESS } from "@/data/site";
import Icon from "@/components/ui/Icon";

// A cell is a string, or [text, kind] where kind is "ok" | "warn" (badge) or "b" (bold).
function Cell({ v }) {
  if (!Array.isArray(v)) return v;
  const [t, k] = v;
  return k === "b" ? <b>{t}</b> : <span className={"badge badge--" + k}>{t}</span>;
}

export function MockTable({ data, num = false, caption }) {
  return (
    <table className={"mtable" + (num ? " mtable--num" : "")}>
      {caption && <caption className="sr">{caption}</caption>}
      <thead><tr>{data.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
      <tbody>{data.rows.map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j}><Cell v={v} /></td>)}</tr>)}</tbody>
    </table>
  );
}

export function MockForm({ fields }) {
  return <div className="mform">{fields.map(([l, hint, tall]) => <span key={l} className={tall ? "tall" : ""}>{l}{hint && <small>{hint}</small>}</span>)}</div>;
}

export function Filters({ items }) {
  return <div className="mfilters">{items.map((f) => <span key={f}>{f}</span>)}</div>;
}

export function Panel({ title, children, className = "" }) {
  return <div className={"mpanel " + className} data-reveal>{title && <h3>{title}</h3>}{children}</div>;
}

export function AppFrame({ active = "Dashboard", title, sub, children, label }) {
  return (
    <div className="app" role="img" aria-label={label || "Illustration of the QuillSchool " + active + " screen"}>
      <aside className="app__side" aria-hidden="true"><b>QuillSchool</b>{MOCK.side.map((s) => <span key={s} className={s === active ? "on" : ""}>{s}</span>)}</aside>
      <div className="app__main" aria-hidden="true">
        {title && <div className="app__title">{title}{sub && <small>{sub}</small>}</div>}
        {children}
      </div>
    </div>
  );
}

export function Bars({ values = MOCK.week }) {
  return <div className="bars">{values.map((v, i) => <i key={i} style={{ height: v + "%" }} />)}</div>;
}

export function DashboardMock({ compact = false }) {
  return (
    <AppFrame active="Dashboard" title="Admin Dashboard" sub={compact ? undefined : "Session 2026-27"} label="Illustration of the QuillSchool admin dashboard with student, faculty, notice and attendance figures">
      <div className="kpis">{MOCK.dash.map(([v, l]) => <div className="kpi" key={l}><b>{v}</b><small>{l}</small></div>)}</div>
      <div className="app__cols">
        <div><p className="app__h">Weekly Institutional Attendance</p><Bars /></div>
        <div><p className="app__h">Operational Launchpad</p><div className="launch">{MOCK.launch.map((l) => <span key={l}>{l}<i aria-hidden="true">→</i></span>)}</div></div>
      </div>
    </AppFrame>
  );
}

export function WhatsAppMock({ compact = false }) {
  const msgs = [
    ["Absence alert", "Aarav Sharma (Class 8-A) was marked absent today.", "9:42 am"],
    ["Fee reminder", "October tuition of ₹4,500 is due. Please pay at the school office.", "10:15 am"],
    ["Notice", "Parent-teacher meeting on Saturday at 10 am.", "1:30 pm"],
  ];
  return (
    <div className={compact ? "" : "wa"} role="img" aria-label="Illustration of WhatsApp messages sent to a parent: an absence alert, a fee reminder and a notice">
      <div className="wa__top" aria-hidden="true"><i><Icon name="sparkle" size={16} /></i><span><b>Your School</b><small>via QuillSchool</small></span></div>
      <div aria-hidden="true">{(compact ? msgs.slice(0, 2) : msgs).map(([h, t, time]) => <p className="wa__msg" key={h}><b>{h}</b>{t}<small>{time}</small></p>)}</div>
    </div>
  );
}

export function AccessMatrix() {
  return (
    <div className="matrix" data-reveal>
      <table>
        <caption className="sr">Which modules each role can access</caption>
        <thead><tr><th scope="col">Module</th>{ACCESS.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>{ACCESS.rows.map(([m, ...v]) => (
          <tr key={m}><th scope="row" style={{ fontWeight: 500 }}>{m}</th>{v.map((x, i) => <td key={i}>{x ? <><span className="dot" aria-hidden="true" /><span className="sr">Yes</span></> : <><span className="dash" aria-hidden="true">—</span><span className="sr">No</span></>}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}

// The visual shown next to each section on /features.
export function FeatureVisual({ kind }) {
  switch (kind) {
    case "dashboard": return <div data-reveal><DashboardMock /></div>;
    case "students": return (
      <div className="grid g2">
        <Panel title="Add Student"><MockForm fields={MOCK.addStudent} /><p className="mlabel">Parent Linkage</p><div className="mactions"><span>Create New Parent</span><span>Link Existing Parent</span></div></Panel>
        <Panel title="UDISE+ Records"><Filters items={["PEN", "Academic Session", "Status"]} /><MockTable data={MOCK.udise} caption="Sample UDISE+ records" /></Panel>
      </div>
    );
    case "faculty": return (
      <div className="grid g2">
        <Panel title="Register Faculty"><MockForm fields={MOCK.addFaculty} /></Panel>
        <Panel title="Class Teachers"><Filters items={["Session", "Class", "Section", "Teacher Name"]} /><MockTable data={MOCK.classTeachers} caption="Sample class teacher assignments" /></Panel>
      </div>
    );
    case "attendance": return (
      <div className="grid" style={{ gap: "1.2rem" }}>
        <div className="grid g2">
          <Panel title="Attendance"><Filters items={["Session", "Class 8", "Section A", "Date"]} /><MockTable data={MOCK.attendance} caption="Sample attendance" /></Panel>
          <Panel title="Student Remark"><MockForm fields={MOCK.remark} /><div className="mactions"><span>Save</span><span>Parent View: On</span></div></Panel>
        </div>
        <Panel title="Class Timetable"><MockTable data={MOCK.timetable} caption="Sample timetable" /></Panel>
      </div>
    );
    case "exams": return (
      <div data-reveal><AppFrame active="Exams" title="Exam Marks · Term 1 · Class 8-A"><MockTable data={MOCK.marks} num caption="Sample exam marks" /></AppFrame></div>
    );
    case "fees": return (
      <div data-reveal><AppFrame active="Fees" title="Collect Fees · Class 8 · Section A"><div style={{ overflowX: "auto" }}><MockTable data={MOCK.fees} num caption="Sample fee lines" /></div><div className="mactions">{MOCK.feeActions.map((a) => <span key={a}>{a}</span>)}</div></AppFrame></div>
    );
    case "reports": return (
      <div className="grid g2">
        <Panel title="Report Card"><Filters items={["Session", "Class", "Section", "Exam"]} /><MockTable data={MOCK.reportCard} caption="Sample results" /><div className="mactions"><span><Icon name="download" size={12} /> Bulk Download</span></div></Panel>
        <Panel title="Publish Notice"><MockForm fields={MOCK.notice} /></Panel>
      </div>
    );
    case "whatsapp": return <div data-reveal><WhatsAppMock /></div>;
    case "access": return <AccessMatrix />;
    default: return null;
  }
}
