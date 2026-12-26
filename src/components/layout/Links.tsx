import { Download, Github, Linkedin, Mail } from "lucide-react";

export function ResumeLink({ label = "Résumé" }: { label?: string }) {
  return <a className="button secondary resume" href="/Omar_Khattab_Resume.pdf" download>
    <Download size={17} /> {label}
  </a>;
}

const profiles = [
  { label: "GitHub", url: "https://github.com/Omar-Khattab-01", Icon: Github },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/omar-khattab-4b10581b9/", Icon: Linkedin },
];

export function Profiles({ showLabels = false }: { showLabels?: boolean }) {
  return (
    <div className="profiles">
      {profiles.map(({ label, url, Icon }) => (
        <a key={url} aria-label={`My ${label} profile`} title={`My ${label} profile`} href={url} target="_blank" rel="noopener noreferrer">
          <Icon />{showLabels && label}
        </a>
      ))}
      <a aria-label="Email me" title="Email me" href="mailto:omar.hosam2000@gmail.com">
        <Mail />{showLabels && "Email me"}
      </a>
    </div>
  );
}
