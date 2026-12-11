import Image from "next/image";
import type { ReactNode } from "react";
import { contentData } from "@/data/content";
import type { Content } from "@/data/content";
import { generalData } from "@/data/general";

// Side projects only: employer work is already covered under Experience.
const projects = [
  {
    title: "Paktec Electric",
    description:
      "Built a full-stack, revenue-generating e-commerce platform with Typesense-powered search and a Firebase backend, handling VPS setup, Docker deployment and DevOps on Hetzner. Reached 50k monthly unique visitors with full SEO integration and top Lighthouse and PageSpeed scores.",
    technologies: "React.js, Next.js, Typesense, Firebase, Docker, VPS",
    links: [{ label: "Website", href: "https://paktec.pk" }],
  },
  {
    title: "Adhan App",
    description:
      "Built a native iOS Adhan alarm app in SwiftUI with support from agentic coding tools.",
    technologies: "SwiftUI",
    links: [
      { label: "Website", href: "https://adhanapp.shariqwaseem.dev" },
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/adhan-alarm-app/id6761374447",
      },
    ],
  },
  {
    title: "Tattoo Masters",
    description:
      "Developed a social app connecting users with tattoo artists worldwide, including chat, geolocation filters, image compression and background tasks.",
    technologies: "React Native, Expo, Firebase, Typesense, MongoDB",
    links: [],
  },
];

const sectionItems = (title: string) =>
  (contentData.find((section) => section.title === title) as Content | undefined)
    ?.items ?? [];

const experience = sectionItems("Work Experience");
const skills = sectionItems("Technical Skills");
const education = sectionItems("Education").slice(0, 1);

const contact = (label: string) =>
  generalData.contacts.find((item) => item.label === label);

const email = contact("Email");

const headerLinks = [
  { label: "LinkedIn", href: contact("LinkedIn")?.href },
  { label: "GitHub", href: contact("Github")?.href },
  { label: "Book a call", href: "https://cal.com/shariq-waseem-nc8a9e" },
  { label: "Resume (PDF)", href: "/resume.pdf" },
];

const linkClass =
  "text-blue-700 underline decoration-blue-700/30 underline-offset-2 hover:decoration-blue-700";

const normalizeHref = (href: string) =>
  /^(https?:|mailto:|tel:)/.test(href) ? href : `https://${href}`;

const renderInlineLinks = (text: string): ReactNode[] =>
  text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);

    if (!match) {
      return <span key={`${part}-${index}`}>{part}</span>;
    }

    return (
      <a
        key={`${match[2]}-${index}`}
        href={normalizeHref(match[2])}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        {match[1]}
      </a>
    );
  });

const firstSentence = (text: string) => {
  const sentenceEnd = text.indexOf(". ");
  return sentenceEnd === -1 ? text : text.slice(0, sentenceEnd + 1);
};

const extraLinks = (item: Content["items"][number]) =>
  Array.from(
    item.description
      .slice(firstSentence(item.description).length)
      .matchAll(/\[([^\]]+)\]\(([^)]+)\)/g),
  )
    .map((match) => ({ label: match[1], href: normalizeHref(match[2]) }))
    .filter((link) => !item.title.includes(link.href));

const Section = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <section className="mt-9">
    <h2 className="border-b border-neutral-200 pb-1.5 font-bold">{title}</h2>
    <div className="mt-4">{children}</div>
  </section>
);

export default function Home() {
  return (
    <main className="mx-auto max-w-[1060px] px-5 py-8 text-[15px] leading-[1.55] text-neutral-900 sm:px-8 sm:py-9">
      <header className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3 sm:gap-x-5 sm:gap-y-1.5">
        <Image
          src="/me.webp"
          alt={`Portrait of ${generalData.name}`}
          width={192}
          height={192}
          priority
          className="h-24 w-24 rounded-full object-cover object-top sm:row-span-2"
        />
        <div className="sm:self-end">
          <h1 className="font-bold">
            {generalData.name}
          </h1>
          <p>{generalData.jobTitle}, Olo Space</p>
        </div>

        <nav
          aria-label="Contact"
          className="col-span-2 flex flex-wrap gap-x-4 gap-y-1 sm:col-span-1 sm:col-start-2 sm:self-start"
        >
          <a className={linkClass} href={email?.href}>
            {email?.value}
          </a>
          {headerLinks.map((link) => (
            <a
              key={link.label}
              className={linkClass}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <p className="mt-6 max-w-[740px]">
        6+ years shipping web and mobile products with React, React Native,
        Next.js and Node.js. Currently building LLM and voice features at Olo
        Space.
      </p>

      <div className="grid gap-x-12 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div>
          <Section title="Experience">
            <div className="space-y-5">
              {experience.map((item) => (
                <article key={`${item.title}-${item.date}`}>
                  <h3 className="font-bold">
                    {renderInlineLinks(item.title)}
                  </h3>
                  <p>{item.date}</p>
                  <p>
                    {renderInlineLinks(firstSentence(item.description))}{" "}
                    <span>{item.subTitle}</span>
                    {extraLinks(item).map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`ml-3 ${linkClass}`}
                      >
                        {link.label}
                      </a>
                    ))}
                  </p>
                </article>
              ))}
            </div>
          </Section>

          <Section title="Projects">
            <div className="space-y-5">
              {projects.map((project) => (
                <article key={project.title}>
                  <h3 className="font-bold">
                    {project.title}
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`ml-3 font-normal ${linkClass}`}
                      >
                        {link.label}
                      </a>
                    ))}
                  </h3>
                  <p>
                    {project.description}{" "}
                    <span>
                      {project.technologies}
                    </span>
                  </p>
                </article>
              ))}
            </div>
          </Section>
        </div>

        <aside>
          <Section title="Skills">
            <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-1">
              {skills.map((skill) => (
                <div key={skill.title}>
                  <dt className="font-bold">{skill.title}</dt>
                  <dd>{skill.subTitle}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section title="Education">
            {education.map((item) => (
              <div key={item.title}>
                <p className="font-bold">{item.title}</p>
                <p>{item.date}</p>
              </div>
            ))}
          </Section>
        </aside>
      </div>
    </main>
  );
}
