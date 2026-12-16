
"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Award,
  CalendarDays,
  Code2,
  FolderGit2,
} from "lucide-react";

const certificates = [
  {
    id: 1,
    title: "Certificate Title 01",
    provider: "Certificate Provider",
    date: "Month Year",
    image: "/images/certificates/certificate-1.png",
    link: "#",
  },
  {
    id: 2,
    title: "Certificate Title 02",
    provider: "Certificate Provider",
    date: "Month Year",
    image: "/images/certificates/certificate-2.png",
    link: "#",
  },
  {
    id: 3,
    title: "Certificate Title 03",
    provider: "Certificate Provider",
    date: "Month Year",
    image: "/images/certificates/certificate-3.png",
    link: "#",
  },
  {
    id: 4,
    title: "Certificate Title 04",
    provider: "Certificate Provider",
    date: "Month Year",
    image: "/images/certificates/certificate-4.png",
    link: "#",
  },
];

export default function Achievements() {
  const [activeIndex, setActiveIndex] = useState(0);

  const previous = () => {
    setActiveIndex((current) =>
      current === 0 ? certificates.length - 1 : current - 1
    );
  };

  const next = () => {
    setActiveIndex((current) =>
      (current + 1) % certificates.length
    );
  };

  return (
    <section
      id="achievements"
      className="overflow-hidden bg-white px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Certifications */}
        <div>
          <div className="mb-10 flex items-center gap-4">
            <Award size={30} strokeWidth={1.8} />

            <h2 className="shrink-0 text-2xl font-bold sm:text-3xl">
              My Certifications
            </h2>

            <div className="h-px flex-1 bg-gray-300" />
          </div>

          {/* Certificate Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {certificates.map((certificate) => (
              <div
                key={certificate.id}
                className="group rounded-[22px] border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Certificate Image */}
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-gray-100 bg-gray-100">
                  <img
                    src={certificate.image}
                    alt={certificate.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Certificate Details */}
                <div className="pt-5">
                  <h3 className="text-lg font-bold leading-snug">
                    {certificate.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {certificate.provider}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-sm text-gray-600">
                      <CalendarDays size={17} />
                      {certificate.date}
                    </span>

                    <a
                      href={certificate.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${certificate.title}`}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-200 transition-all hover:bg-black hover:text-white"
                    >
                      <ExternalLink size={19} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certificate Navigation */}
          <div className="mt-8 flex items-center justify-center gap-5">
            <button
              onClick={previous}
              aria-label="Previous certificates"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 transition hover:bg-black hover:text-white"
            >
              <ArrowLeft size={19} />
            </button>

            <div className="flex gap-2">
              {certificates.map((certificate, index) => (
                <button
                  key={certificate.id}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to certificate ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    activeIndex === index
                      ? "w-8 bg-black"
                      : "w-2.5 bg-gray-300"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next certificates"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 transition hover:bg-black hover:text-white"
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>

        {/* Coding Profiles */}
        <div className="mt-28">
          <div className="mb-10 flex items-center gap-4">
            <Code2 size={30} strokeWidth={1.8} />

            <h2 className="shrink-0 text-2xl font-bold sm:text-3xl">
              Coding Profiles
            </h2>

            <div className="h-px flex-1 bg-gray-300" />
          </div>

          <div className="grid gap-8 lg:grid-cols-2">

            {/* LeetCode */}
            <div className="overflow-hidden rounded-[24px] border border-gray-200 p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold">
                    LeetCode Stats
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    My problem-solving journey
                  </p>
                </div>

                <a
                  href="https://leetcode.com/u/0gZp6VH6vk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit LeetCode"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 hover:bg-black hover:text-white"
                >
                  <ExternalLink size={18} />
                </a>
              </div>

              <div className="flex min-h-[180px] items-center justify-center overflow-hidden rounded-xl bg-gray-50 p-3">
                <img
                  src="https://leetcard.jacoblin.cool/0gZp6VH6vk?theme=light&font=Poppins&ext=contest"
                  alt="LeetCode statistics"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>

            {/* GitHub */}
            <div className="overflow-hidden rounded-[24px] border border-gray-200 p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold">
                    GitHub Activity
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    My development contributions
                  </p>
                </div>

                <a
                  href="https://github.com/ashikahamed221"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit GitHub profile"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 hover:bg-black hover:text-white"
                >
                  <FolderGit2 />
                </a>
              </div>

              <div className="flex min-h-[180px] items-center justify-center overflow-hidden rounded-xl bg-gray-50 p-3">
                <img
                  src="https://github-readme-activity-graph.ashutosh-dwivedi0710.workers.dev/graph?username=ashikahamed221&bg_color=ffffff&title_color=000000&color=000000&line=000000&area_color=000000&area=true&hide_border=true"
                  alt="GitHub contribution activity graph"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>

     

          </div>
        </div>

      </div>
    </section>
  );
}
