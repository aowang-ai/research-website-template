import Image from "next/image";
import { Github, GraduationCap, Mail } from "lucide-react";
import { aboutMe } from "@/data/aboutme";
import { formatMonth } from "@/data/timeline";
import { liAuto, senseTime, sjtu } from "@/data/experience";

export function ProfileSection() {
  const { name, imageUrl, university, advisor, research, email, googleScholarUrl, githubUsername } =
    aboutMe;
  return (
    <section id="about" className="profile" aria-labelledby="name">
      <h1 id="name">{name}</h1>
      <Image className="portrait" src={imageUrl} alt={name} priority width={208} height={228} />
      <div className="bio">
        <p>
          I’m a Ph.D. student at <a href={university.url}>{university.name}</a>, advised by Prof.{" "}
          <a className="author-name" href={advisor.url}>
            {advisor.name}
          </a>
          . I’m also a research assistant in Prof.{" "}
          <a className="author-name" href={sjtu.advisorUrl}>
            {sjtu.advisor}
          </a>
          ’s group at <a href={sjtu.companyUrl}>{sjtu.company}</a>. Since{" "}
          <time dateTime={liAuto.start}>{formatMonth(liAuto.start, "long")}</time>, I’ve been
          interning with the <strong>{liAuto.team}</strong> team at{" "}
          <a href={liAuto.companyUrl}>{liAuto.company}</a>. Previously, I was an {senseTime.title}{" "}
          on the {senseTime.team} team at <a href={senseTime.companyUrl}>{senseTime.company}</a>.
        </p>
        <p>
          {research} {aboutMe.service}
        </p>
      </div>
      <div className="contacts">
        <a href={"mailto:" + email} title={email}>
          <Mail />
          Email
        </a>
        <a href={googleScholarUrl}>
          <GraduationCap />
          Google Scholar
        </a>
        <a href={"https://github.com/" + githubUsername}>
          <Github />
          GitHub
        </a>
      </div>
    </section>
  );
}
