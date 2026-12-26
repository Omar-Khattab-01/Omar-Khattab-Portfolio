const courses = [
  "Operating Systems", "Software Engineering", "Database Design", "Machine Learning", "Data Science",
  "Algorithms", "Computer Architecture", "Information Retrieval", "Network Security", "Human-Computer Interaction",
];

export default function Education() {
  return (
    <section id="education" className="block-section" tabIndex={-1} aria-labelledby="education-title">
      <div className="wrap split">
        <h2 id="education-title">Education</h2>
        <div>
          <div className="dates">September 2020 – April 2026</div>
          <h3>University of Ottawa</h3>
          <div className="company">Honours Bachelor of Science in Computer Science</div>
          <p>Ottawa, ON · GPA 7.5/10 · 30 core computer science courses</p>
          <h4>Selected courses</h4>
          <ul className="tags">{courses.map(course => <li key={course}>{course}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
