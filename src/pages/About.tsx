import { useState } from "react";

const principles = [
  ["Reliability", "I check for missing data and make it clear what went wrong."],
  ["Repeatable checks", "I keep the original files so I can run the same check again."],
  ["Readable code", "I write code and setup notes with the next person in mind."],
  ["Testing", "I use tests and benchmarks to see what changed."],
];

export default function About() {
  const [error, setError] = useState(false);
  return (
    <section id="about" className="block-section" tabIndex={-1} aria-labelledby="about-title">
      <div className="wrap split">
        <div className="portrait">
          {error ? <span>OK</span> : <img alt="Omar Khattab" width="640" height="767"
            loading="lazy" src="/portrait.webp" onError={() => setError(true)} />}
        </div>
        <div>
          <h2 id="about-title">About me</h2>
          <p>On a bus or rail shift, I could have a full schedule in front of me and just need the time of my next trip. I think about that when I build software. If a tool flags a missing stop, I want to go straight to the row that explains it.</p>
          <p>I studied computer science at the University of Ottawa. Outside of transit, I’ve built apps for restaurants and clinics, automated data processing with Python and explored how machine learning can help find relevant documents.</p>
          <dl className="principles">
            {principles.map(([title, detail]) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}
