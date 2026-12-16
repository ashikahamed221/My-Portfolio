
"use client";

import {
  ArrowUpRight,
  ArrowUp,

  Mail,
  Code2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { SiLeetcode } from "react-icons/si";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/ashikahamed221",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "YOUR_LINKEDIN_URL",
    icon: CiLinkedin,
  },
  {
    label: "LeetCode",
    href: "YOUR_LEETCODE_URL",
    icon: SiLeetcode,
  },
  {
    label: "HackerRank",
    href: "YOUR_HACKERRANK_URL",
    icon: Code2,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white px-6 pb-8 pt-16 sm:px-10 lg:px-16">

      <div className="mx-auto max-w-7xl">

        {/* Main Footer */}
        <div className="grid gap-12 border-b border-gray-200 pb-12 md:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 text-2xl font-light shadow-sm transition hover:bg-black hover:text-white"
            >
              AA
            </a>

            <h3 className="mt-5 text-xl font-bold">
              Ashik Ahamed
            </h3>

            <p className="mt-3 max-w-xs text-sm leading-7 text-gray-600">
              Full Stack Developer passionate about building
              modern, responsive and meaningful web applications.
            </p>

            <a
              href="mailto:YOUR_EMAIL@example.com"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold transition hover:text-gray-500"
            >
              <Mail size={16} />
              Get in touch
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em]">
              Quick Links
            </h4>

            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="w-fit text-sm text-gray-600 transition hover:translate-x-1 hover:text-black"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em]">
              Connect With Me
            </h4>

            <p className="mt-6 max-w-xs text-sm leading-7 text-gray-600">
              Let's connect, share ideas and create something
              meaningful together.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 transition-all duration-300 hover:-translate-y-1 hover:bg-black hover:text-white"
                  >
                    <Icon size={19} />
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 pt-7 sm:flex-row">

          <p className="text-center text-xs text-gray-500 sm:text-left">
            © <strong className="font-bold text-black">2026</strong> Ashik Ahamed. All rights reserved.
          </p>

          <p className="text-xs font-medium text-gray-500">
            Designed & Built with care.
          </p>

          <button
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 transition-all hover:bg-black hover:text-white"
          >
            <ArrowUp size={18} />
          </button>

        </div>

      </div>
    </footer>
  );
}
