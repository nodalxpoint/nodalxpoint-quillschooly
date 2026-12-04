import Icon from "@/components/ui/Icon";

const SIDE = ["Dashboard", "Students", "Staff", "Academics", "Attendance", "Exams", "Fees", "Communication", "Reports", "Settings"];
const STATS = [["1,248", "Students", "cap"], ["64", "Faculty", "users"], ["12", "Notices", "chat"], ["94%", "Attendance", "chart"]];
const APPS = [["Attendance", "cal"], ["Homework", "book"], ["Timetable", "cal"], ["Fees", "wallet"], ["Results", "chart"], ["Notices", "bell"]];

export default function HeroMock() {
  return (
    <div className="mock">
      <div className="laptop">
        <aside className="lp__side"><b>QuillSchool</b>{SIDE.map((s, i) => <span key={s} className={i === 0 ? "on" : ""}>{s}</span>)}</aside>
        <div className="lp__main">
          <div className="lp__top"><span>Demo Public School ▾</span><i>A</i></div>
          <h4>Dashboard</h4><small>Academic Year 2026 - 27</small>
          <div className="lp__stats">{STATS.map(([v, l, ic], i) => <div key={l} className={"s" + i}><Icon name={ic} size={16} /><b>{v}</b><small>{l}</small></div>)}</div>
          <div className="lp__cols">
            <div className="lp__chart"><small>Attendance Overview</small>
              <svg viewBox="0 0 300 110" preserveAspectRatio="none"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22B08F" stopOpacity=".35" /><stop offset="1" stopColor="#22B08F" stopOpacity="0" /></linearGradient></defs>
                <path d="M0 70L60 62 120 56 190 36 300 26V110H0z" fill="url(#ga)" /><path d="M0 70L60 62 120 56 190 36 300 26" fill="none" stroke="#0C8F72" strokeWidth="3" strokeLinecap="round" /></svg>
            </div>
            <div className="lp__act"><small>Recent Activities</small><p>Fee payment received</p><p>New student admitted</p><p>Exam schedule published</p></div>
          </div>
        </div>
      </div>
      <div className="laptop__base" />
      <div className="phone">
        <div className="ph__head"><b>QuillSchool</b><span>Hello, Aarav<small>Class 10 - A</small></span></div>
        <div className="ph__grid">{APPS.map(([l, ic], i) => <div key={l} className={"a" + i}><Icon name={ic} size={18} /><small>{l}</small></div>)}</div>
      </div>
    </div>
  );
}
