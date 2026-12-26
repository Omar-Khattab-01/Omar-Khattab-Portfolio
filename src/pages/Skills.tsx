import { Braces, Database, Terminal, Brain, Smartphone, Wrench } from "lucide-react";

const skills = [
  {
    icon: Braces, title: "Languages & interfaces",
    context: "I build interfaces for reading schedules and checking data.",
    tools: "TypeScript, React, JavaScript, HTML, CSS, Python, Java, C++, SQL, Bash",
  },
  {
    icon: Database, title: "Backend & APIs",
    context: "I use Spring Boot for web services and Firebase for sign-in.",
    tools: "Node.js, REST APIs, Next.js, PostgreSQL, MySQL, Prisma, JDBC, JSON, SQLite",
  },
  {
    icon: Terminal, title: "Automation & testing",
    context: "I write scripts and run checks with GitHub Actions.",
    tools: "pytest, Selenium, Requests, CI scripting, PowerShell, Vitest",
  },
  {
    icon: Brain, title: "Data & machine learning",
    context: "I check GTFS feeds and work on document search and classification.",
    tools: "TensorFlow, Keras, scikit-learn, NumPy, pandas, Matplotlib, Elasticsearch",
  },
  {
    icon: Smartphone, title: "Mobile",
    context: "I’ve worked on car bookings in Android with real-time updates.",
    tools: "Kotlin, Java, ViewBinding, AndroidX Navigation, Firebase Analytics",
  },
  {
    icon: Wrench, title: "Developer tools",
    context: "I use Git to share code and Jupyter to repeat experiments.",
    tools: "Git, GitHub, Gradle, Maven, Docker, Jupyter Notebook, Postman",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="block-section" tabIndex={-1} aria-labelledby="skills-title">
      <div className="wrap">
        <h2 id="skills-title">Skills</h2>
        <div className="skill-grid">
          {skills.map(({ title, icon: Icon, context, tools }) => (
            <div key={title}>
              <Icon aria-hidden="true" size={23} />
              <h3>{title}</h3>
              <p>{context}</p>
              <p>{tools}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
