
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
    ArrowLeft,
    ArrowRight,
    ExternalLink,
} from "lucide-react";

const projects = [
    {
        id: 1,
        title: "Pocket Tracker",
        description: "manage your finances with ease, track expenses, and gain insights into your spending habits.",
        techStack: ["Next.js", "Prisma", "PostgreSQL"],
        image : "/images/projects/pocket-tracker.png",
        liveLink: "https://your-project.vercel.app",
        githubLink: "https://github.com/username/project",
    },
    {
        id: 2,
        title: "My New Project",
        description: "A description of what this application does.",
        techStack: ["Next.js", "Prisma", "PostgreSQL"],
        image : "/images/project2.png",
        liveLink: "https://your-project.vercel.app",
        githubLink: "https://github.com/username/project",
    },
    {
        id: 3,
        title: "My New Project",
        description: "A description of what this application does.",
        techStack: ["Next.js", "Prisma", "PostgreSQL"],
        image : "/images/project3.png",
        liveLink: "https://your-project.vercel.app",
        githubLink: "https://github.com/username/project",
    },
    {
        id: 4,
        title: "My New Project",
        description: "A description of what this application does.",
        techStack: ["Next.js", "Prisma", "PostgreSQL"],
        image : "/images/project4.png",
        liveLink: "https://your-project.vercel.app",
        githubLink: "https://github.com/username/project",
    },
    {
        id: 5,
        title: "My New Project",
        description: "A description of what this application does.",
        techStack: ["Next.js", "Prisma", "PostgreSQL"],
        image : "/images/project5.png",
        liveLink: "https://your-project.vercel.app",
        githubLink: "https://github.com/username/project",
    },

];

export default function Projects() {
    const [activeIndex, setActiveIndex] = useState(0);

    const previous = () => {
        setActiveIndex((current) =>
            (current - 1 + projects.length) % projects.length
        );
    };

    const next = () => {
        setActiveIndex((current) =>
            (current + 1) % projects.length
        );
    };

    const getPosition = (index: number) => {
        const total = projects.length;
        let difference = (index - activeIndex + total) % total;

        if (difference > total / 2) {
            difference -= total;
        }

        return difference;
    };

    return (
        <section
            id="projects"
            className="overflow-hidden bg-white px-5 py-24 sm:px-8 lg:px-16"
        >
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mb-20 text-center">
                    <div className="mb-5 flex items-center justify-center gap-3">
                        <span className="h-3 w-3 rounded-full bg-black" />
                        <p className="text-sm font-semibold uppercase tracking-[0.25em]">
                            My Projects
                        </p>
                    </div>

                    <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
                        Things I've Built.
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
                        A collection of projects showcasing my development
                        skills, creativity and problem-solving abilities.
                    </p>
                </div>

                {/* 3D Carousel */}
                <div className="relative mx-auto flex h-[520px] max-w-6xl items-center justify-center">

                    <AnimatePresence initial={false}>
                        {projects.map((project, index) => {
                            const position = getPosition(index);

                            if (Math.abs(position) > 1) return null;

                            const isActive = position === 0;

                            return (
                                <motion.div
                                    key={project.id}
                                    initial={{
                                        opacity: 0,
                                        scale: 0.7,
                                        x: position * 180,
                                    }}
                                    animate={{
                                        opacity: isActive ? 1 : 0.45,
                                        x: position * (isActive ? 0 : 300),
                                        scale: isActive ? 1 : 0.78,
                                        rotateY: position * -12,
                                        zIndex: isActive ? 20 : 10,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        scale: 0.6,
                                    }}
                                    transition={{
                                        duration: 0.65,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    style={{
                                        transformStyle: "preserve-3d",
                                    }}
                                    className={`absolute w-[78%] max-w-[520px] ${isActive
                                        ? "pointer-events-auto"
                                        : "pointer-events-none"
                                        }`}
                                >
                                    {/* Project Card */}
                                    <div className="overflow-hidden rounded-[24px] border border-gray-200 bg-white p-3 shadow-2xl sm:p-4">

                                        {/* Image Placeholder */}
                                        <div className="flex aspect-[16/8] items-center justify-center overflow-hidden rounded-2xl bg-gray-100">
                                            <img
                                                src={project.image}
                                                alt={`${project.title} project preview`}
                                                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                                            />
                                           
                                        </div>

                                        {/* Project Details */}
                                        <div className="px-2 pb-3 pt-6 sm:px-3">

                                            <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                                                {project.title}
                                            </h3>

                                            <p className="mt-3 line-clamp-2 text-sm leading-7 text-gray-600 sm:text-base">
                                                {project.description}
                                            </p>

                                            {/* Tech Stack */}
                                            <div className="mt-5 flex flex-wrap gap-2">
                                                {project.techStack.map(
                                                    (tech) => (
                                                        <span
                                                            key={tech}
                                                            className="rounded-full border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600"
                                                        >
                                                            {tech}
                                                        </span>
                                                    )
                                                )}
                                            </div>

                                            {/* CTA */}
                                            <div className="mt-7 flex flex-wrap gap-3">
                                                {project.liveLink && (
                                                    <a
                                                        href={project.liveLink}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                                                    >
                                                        Visit Project
                                                        <ExternalLink size={16} />
                                                    </a>
                                                )}

                                                {project.githubLink && (
                                                    <a
                                                        href={project.githubLink}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-2 rounded-full border border-black px-5 py-3 text-sm font-semibold text-black transition hover:bg-black hover:text-white"
                                                    >
                                                        GitHub
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>

                    {/* Previous */}
                    <button
                        onClick={previous}
                        aria-label="Previous project"
                        className="absolute left-0 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white shadow-lg transition hover:bg-black hover:text-white sm:-left-5 sm:h-14 sm:w-14"
                    >
                        <ArrowLeft size={21} />
                    </button>

                    {/* Next */}
                    <button
                        onClick={next}
                        aria-label="Next project"
                        className="absolute right-0 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white shadow-lg transition hover:bg-black hover:text-white sm:-right-5 sm:h-14 sm:w-14"
                    >
                        <ArrowRight size={21} />
                    </button>
                </div>

                {/* Pagination */}
                <div className="mt-8 flex items-center justify-center gap-3">
                    {projects.map((project, index) => (
                        <button
                            key={project.id}
                            onClick={() => setActiveIndex(index)}
                            aria-label={`Go to project ${index + 1}`}
                            className={`h-3 rounded-full transition-all duration-300 ${activeIndex === index
                                ? "w-9 bg-black"
                                : "w-3 bg-gray-300"
                                }`}
                        />
                    ))}
                </div>

                {/* Project Counter */}
                <p className="mt-5 text-center text-sm font-medium text-gray-400">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(projects.length).padStart(2, "0")}
                </p>

            </div>
        </section>
    );
}
