
"use client";

import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
} from "lucide-react";

const experiences = [
  {
    id: 1,
    role: "Full Stack Developer",
    company: "Megathil Endeavours (OPC) Pvt. Ltd.",
    employment: "Full-time",
    duration: "Apr 2026 – Oct 2026",
    location: "Chennai, Tamil Nadu, India · On-site",
    description: [
      "Building and maintaining production features using Next.js, Prisma ORM, and Neon (PostgreSQL) as part of the core development team.",
      "Collaborating with the team to design and implement scalable full-stack solutions, from database schema to UI.",
      "Continuing to strengthen skills in modern full-stack architecture while exploring AI integration into upcoming projects.",
    ],
    skills: [
      "Next.js",
      "Prisma ORM",
      "Neon PostgreSQL",
      "TypeScript",
    ],
  },
  {
    id: 2,
    role: "MERN Stack Developer",
    company: "Megathil Endeavours (OPC) Pvt. Ltd.",
    employment: "Internship",
    duration: "Jan 2026 – Mar 2026",
    location: "Chennai, Tamil Nadu, India",
    description: [
      "Developed responsive, interactive web features using React.js, Node.js, Express.js, and MongoDB.",
      "Worked across the stack — from REST API development to frontend UI implementation using Tailwind CSS.",
      "Practiced version control and collaborative development workflows using Git and GitHub.",
      "Performance in the role led to a full-time offer as a Full Stack Developer at the end of the internship.",
    ],
    skills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Git",
    ],
  },
];

export default function WorkExperience() {
  return (
    <section
      id="experience"
      className="bg-white px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
            Work Experience
            <span className="text-gray-400">.</span>
          </h2>
        </div>

        {/* Company */}
        <div className="mb-12 flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-gray-50">
            <BriefcaseBusiness size={23} />
          </div>

          <div>
            <h3 className="text-lg font-bold sm:text-xl">
              Megathil Endeavours
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              10 months · Chennai, India
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Central Timeline Line */}
          <div className="absolute bottom-6 left-[11px] top-0 w-px bg-gray-300 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <div
                key={experience.id}
                className="relative grid md:grid-cols-2 md:gap-12"
              >

                {/* Timeline Dot */}
                <div className="absolute left-[4px] top-7 z-10 h-[15px] w-[15px] rounded-full border-[4px] border-white bg-black shadow-[0_0_0_1px_#d1d5db] md:left-1/2 md:-translate-x-1/2" />

                {/* Experience Card */}
                <motion.div
                  initial={{
                    opacity: 0,
                    x: index % 2 === 0 ? -30 : 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.5,
                    ease: "easeOut",
                  }}
                  className={`ml-8 max-w-[480px] md:ml-0 ${
                    index % 2 === 0
                      ? "md:col-start-1 md:justify-self-end"
                      : "md:col-start-2 md:justify-self-start"
                  }`}
                >
                  <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6">

                    {/* Role */}
                    <div className="mb-4">
                      <h3 className="text-lg font-bold sm:text-xl">
                        {experience.role}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-gray-600">
                        {experience.company}
                      </p>

                      <span className="mt-2 inline-flex rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                        {experience.employment}
                      </span>
                    </div>

                    {/* Date and Location */}
                    <div className="mb-5 flex flex-col gap-2 text-sm text-gray-500">
                      <span className="flex items-center gap-2">
                        <CalendarDays size={15} />
                        {experience.duration}
                      </span>

                      <span className="flex items-center gap-2">
                        <MapPin size={15} />
                        {experience.location}
                      </span>
                    </div>

                    {/* Responsibilities */}
                    <ul className="space-y-3 text-sm leading-6 text-gray-600">
                      {experience.description.map((item, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-black" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Skills */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {experience.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:border-black hover:text-black"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                  </div>
                </motion.div>

                {/* Timeline Date - Desktop */}
                <div
                  className={`hidden pt-7 md:block ${
                    index % 2 === 0
                      ? "md:col-start-2 md:pl-4"
                      : "md:col-start-1 md:row-start-1 md:pr-4 md:text-right"
                  }`}
                >
                  <span className="text-sm font-semibold text-gray-500">
                    {experience.duration}
                  </span>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
