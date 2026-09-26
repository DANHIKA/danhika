"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

type Skill = { label: string; icon: string | { src: string } };

const skills: Skill[] = [
  { label: "React", icon: "devicon-react-original colored" },
  { label: "TypeScript", icon: "devicon-typescript-plain colored" },
  { label: "Next.js", icon: "devicon-nextjs-original" },
  { label: "JavaScript", icon: "devicon-javascript-plain colored" },
  { label: "Vue.js", icon: "devicon-vuejs-plain colored" },
  { label: "PHP", icon: "devicon-php-plain colored" },
  { label: "HTML5", icon: "devicon-html5-plain colored" },
  { label: "CSS3", icon: "devicon-css3-plain colored" },
  { label: "Node.js", icon: "devicon-nodejs-plain colored" },
  { label: "C# / .NET", icon: "devicon-csharp-plain colored" },
  { label: "MongoDB", icon: "devicon-mongodb-plain colored" },
  { label: "MySQL", icon: "devicon-mysql-plain colored" },
  { label: "Git", icon: "devicon-git-plain colored" },
  { label: "Docker", icon: "devicon-docker-plain colored" },
  { label: "GitHub Actions", icon: "devicon-githubactions-plain colored" },
  { label: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
  { label: "Power Apps", icon: { src: "/icons/power-apps.svg" } },
  { label: "Power Automate", icon: { src: "/icons/power-automate.svg" } },
  { label: "Dataverse", icon: { src: "/icons/dataverse.svg" } },
  { label: "Microsoft Entra ID", icon: { src: "/icons/entra-id.svg" } },
  { label: "React Native", icon: "devicon-reactnative-original" },
  { label: "SQL Server", icon: "devicon-microsoftsqlserver-plain colored" },
  { label: "Oracle Cloud Infrastructure", icon: "devicon-oracle-original" },
  { label: "Nginx", icon: "devicon-nginx-original" },
  { label: "Jenkins", icon: "devicon-jenkins-line" },
  { label: "Postman", icon: "devicon-postman-plain colored" },
  { label: "Jira", icon: "devicon-jira-plain colored" },
];

const CELL_COUNT = 10;
const CYCLE_MS = 3200;

// Spread the flat skills list round-robin across the grid cells, so each
// cell owns its own small pool to cycle through.
const pools: Skill[][] = Array.from({ length: CELL_COUNT }, (_, i) =>
  skills.filter((_, idx) => idx % CELL_COUNT === i)
);

function SkillIcon({ icon }: { icon: Skill["icon"] }) {
  if (typeof icon === "string") {
    return <i className={icon} style={{ fontSize: "1.75rem" }} aria-hidden="true" />;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={icon.src} alt="" className="h-7 w-7" aria-hidden="true" />;
}

function SkillCell({ pool, offset }: { pool: Skill[]; offset: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (pool.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % pool.length);
    }, CYCLE_MS + offset);
    return () => clearInterval(id);
  }, [pool.length, offset]);

  const current = pool[index];
  if (!current) return null;

  return (
    <div className="flex h-32 sm:h-36 items-center justify-center gap-2.5 border-r border-b border-border px-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.label}
          initial={{ opacity: 0, filter: "blur(8px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="flex items-center gap-2.5"
        >
          <SkillIcon icon={current.icon} />
          <span className="text-sm sm:text-base font-semibold text-foreground whitespace-nowrap">
            {current.label}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function SkillsCarousel() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="skills" className="relative w-full py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          aria-expanded={expanded}
        >
          <Plus className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-45" : ""}`} />
          (Tools & technologies)
        </button>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-snug text-primary"
        >
          One stack for the whole job, from the interface to the infrastructure.
        </motion.h2>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <p className="max-w-3xl mt-4 text-muted-foreground">
                Frontend frameworks, backend languages, databases, the Microsoft
                Power Platform, and the DevOps tooling that ships and runs it
                all — the tiles below rotate through the full list.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 border-t border-l border-border">
          {pools.map((pool, i) => (
            <SkillCell key={i} pool={pool} offset={i * 250} />
          ))}
        </div>
      </div>

      {/* Add Devicon stylesheet */}
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />
    </section>
  );
}
