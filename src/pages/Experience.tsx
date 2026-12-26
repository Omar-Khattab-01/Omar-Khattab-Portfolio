const roles = [
  {
    title: "Transit Systems Integrator",
    dates: "November 30, 2026 – Present",
    company: "City of Ottawa / OC Transpo",
    text: "I came to systems integration through three roles at OC Transpo. I drove buses, operated light rail and worked with the schedule data riders use to plan trips.",
  },
  {
    title: "Business Specialist, Customer Information Systems (GTFS)",
    dates: "June – November 2026",
    company: "City of Ottawa / OC Transpo",
    text: "I checked static and real-time transit feeds for service changes. When bus or rail schedules differed across exports, I traced the differences and documented them for handoff. The data feeds trip planners and passenger displays.",
  },
  {
    title: "Electric Rail Operator (ERO)",
    dates: "April 2025 – June 2026",
    company: "OC Transpo",
    text: "I operated light rail trains and stayed in radio contact with the Control Centre. I responded to alarms and service disruptions, recorded incidents and escalated issues.",
  },
  {
    title: "Bus Operator",
    dates: "March 2024 – April 2025",
    company: "OC Transpo",
    text: "I drove busy routes in Ottawa, handled conflicts and worked with the Control Centre during detours and emergencies. I saw how a change to a stop or a schedule affected riders.",
  },
  {
    title: "Machine Learning Engineer",
    dates: "Started January 2026",
    company: "University of Ottawa",
    text: "I built Python pipelines that turned news articles into structured JSON for Elasticsearch. I worked on TensorFlow models that matched questions to answers. To compare changes, I automated relevance scoring, repeated benchmarks and checked for coverage gaps and unsupported answers.",
  },
  {
    title: "Independent Application Developer",
    dates: "January 2020 – Present",
    company: "Personal projects and client applications",
    text: "I work out what an app needs to do, design the screens, build APIs and update the database. I test the software and write guides for setup, maintenance and recovery.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="block-section" tabIndex={-1} aria-labelledby="experience-title">
      <div className="wrap split">
        <div>
          <h2 id="experience-title">Experience</h2>
          <p>Ottawa, Ontario</p>
        </div>
        <ol className="timeline">
          {roles.map(({ title, dates, company, text }) => (
            <li key={title}>
              <div className="dates">{dates}</div>
              <h3>{title}</h3>
              <div className="company">{company}</div>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
