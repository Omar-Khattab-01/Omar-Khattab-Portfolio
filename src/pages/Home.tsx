import { ArrowDown, Mail, MapPin } from "lucide-react";
import { Profiles } from "@/components/layout/Links";
import { Train } from "@/components/layout/Train";

export default function Home() {
  return (
    <section id="home" aria-labelledby="name-heading" className="hero" tabIndex={-1}>
      <div className="wrap">
        <div className="intro">
          <a className="location" href="https://maps.google.com/?q=Ottawa,ON" target="_blank" rel="noopener noreferrer">
            <MapPin size={16} /> Ottawa, Ontario
          </a>
          <h1 id="name-heading">Omar Khattab<span>.</span></h1>
          <p className="role">Transit Systems Integrator</p>
          <p className="employer">OC Transpo</p>
          <p className="lead">
            I’ve driven buses and operated light rail in Ottawa. I build tools to check transit data, look up shifts and plan projects.
          </p>
          <div className="actions">
            <a className="button primary" href="#projects">View projects <ArrowDown size={18} /></a>
            <a className="button secondary" href="#contact"><Mail size={18} /> Contact me</a>
            <Profiles />
          </div>
        </div>
      </div>
      <Train />
    </section>
  );
}
