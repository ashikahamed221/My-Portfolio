
"use client";

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiJavascript,
  SiHtml5,
  SiNodedotjs,
  SiExpress,
  SiPrisma,
  SiMongodb,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiRender,
  SiFastapi,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";
import { FaJava, FaPython, FaCss3Alt } from "react-icons/fa";
import { GoGear } from "react-icons/go";

import GlassIcons, {
  type GlassIconsItem,
} from "@/components/ui/GlassIcons";

// Programming Languages
const programming: GlassIconsItem[] = [
  { icon: <SiJavascript />, label: "JavaScript", color: "silver" },  
  { icon: <FaJava />, label: "Java", color: "silver" },
  { icon: <FaPython />, label: "Python", color: "silver" },
  { icon: <SiTypescript />, label: "TypeScript", color: "silver" },
];

// Frontend & Backend
const development: GlassIconsItem[] = [
  { icon: <SiHtml5 />, label: "HTML5", color: "silver" },
  { icon: <FaCss3Alt />, label: "CSS3", color: "silver" },
  { icon: <SiReact />, label: "React.js", color: "silver" },
  { icon: <SiNextdotjs />, label: "Next.js", color: "silver" },
  { icon: <SiTailwindcss />, label: "Tailwind CSS", color: "silver" },
  { icon: <SiExpress />, label: "Express.js", color: "silver" },
  { icon: <SiNodedotjs />, label: "Node.js", color: "silver" },
  { icon: <SiPrisma />, label: "Prisma", color: "silver" },
  { icon: <SiFastapi />, label: "FastAPI", color: "silver" },
  { icon: <GoGear />, label: "REST APIs", color: "silver" },
  { icon: <SiMongodb />, label: "MongoDB", color: "silver" },
  { icon: <SiPostgresql />, label: "PostgreSQL", color: "silver" },
];

// Tools & Platforms - Unchanged
const tools: GlassIconsItem[] = [
  { icon: <SiGit />, label: "Git", color: "silver" },
  { icon: <SiGithub />, label: "GitHub", color: "silver" },
  { icon: <SiPostman />, label: "Postman", color: "silver" },
  { icon: <VscVscode />, label: "VS Code", color: "silver" },
  { icon: <SiVercel />, label: "Vercel", color: "silver" },
  { icon: <SiRender />, label: "Render", color: "silver" },
];

function SkillCategory({
  title,
  items,
}: {
  title: string;
  items: GlassIconsItem[];
}) {
  return (
    <div className="mb-16">
      <div className="mb-10 flex items-center gap-5">
        <h3 className="shrink-0 text-xl font-bold sm:text-2xl">
          {title}
        </h3>
        <div className="h-px flex-1 bg-gray-300" />
      </div>

      <GlassIcons
        items={items}
        size={112}
        gap={38}
        columns={7}
        roundness={0.3}
        refraction={0.8}
        bevel={0.6}
        frost={0.25}
        shine={0.8}
        tint="#ffffff"
        tintOpacity={0.2}
        iconColor="#111111"
        plate="tilt"
        hover="lift"
        labels="always"
        intro={true}
        theme="light"
        className="w-full"
      />
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-white px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-16 text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-3 w-3 rounded-full bg-black" />
            <p className="text-sm font-semibold uppercase tracking-[0.25em]">
              My Skills
            </p>
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Tools & Technologies I Work With
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-gray-600 sm:text-lg">
            A modern tech stack to build scalable,
            high-performance web applications.
          </p>
        </div>

        {/* Skill Categories */}
        <SkillCategory
          title="Programming Languages"
          items={programming}
        />

        <SkillCategory
          title="Frontend & Backend"
          items={development}
        />

        <SkillCategory
          title="Tools & Platforms"
          items={tools}
        />

      </div>
    </section>
  );
}
