
"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Mail, Star } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="overflow-hidden bg-white px-6 py-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Label */}
          <div className="mb-8 flex items-center gap-4">
            <span className="h-3 w-3 rounded-full bg-black" />
            <p className="text-sm font-semibold uppercase tracking-[0.25em]">
              Say Hii
            </p>
          </div>

          {/* Heading */}
          <h2 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-2xl lg:text-4xl">
            Let's Build Something
            <br />
            Together<span className="text-gray-400">.</span>
          </h2>

          {/* Description */}
          <p className="mt-8 max-w-2xl text-base leading-8 text-gray-600 sm:text-xl">
            Have a project, opportunity or just want to say hi?
            I'd love to hear from you.
          </p>

          {/* Contact Button */}
          <a
            href="mailto:ashikahamed2217@gmail.com"
            className="group relative mt-12 inline-flex items-center gap-5 rounded-full bg-black px-5 py-4 text-lg font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-gray-800 hover:shadow-xl"
          >
            <Mail size={20} strokeWidth={1.8} />

            Say Hii

            <ArrowUpRight
              size={25}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>

        {/* RIGHT ENVELOPE ILLUSTRATION */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto flex aspect-square w-full max-w-[440px] items-center justify-center"
        >
          {/* Background Circle */}
          <div className="absolute h-[75%] w-[75%] rounded-full bg-gray-100" />

          {/* Orbit */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[90%] w-[90%] rounded-full border border-dashed border-gray-300"
          />

          {/* Floating Envelope */}
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [-2, 1, -2] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 flex h-64 w-[75%] items-center justify-center rounded-[28px] border border-gray-200 bg-white shadow-[0_25px_50px_rgba(0,0,0,0.12)] sm:h-72"
          >
            {/* Envelope Icon */}
            <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-gray-50">
              <Mail size={76} strokeWidth={1.3} />
            </div>

            {/* Envelope Bottom Flap */}
            <div className="absolute -bottom-1 left-0 h-24 w-full rounded-b-[28px] border-b border-gray-200 bg-gradient-to-b from-transparent to-gray-100/80" />
          </motion.div>

          {/* Decorative Star */}
          <motion.div
            animate={{ rotate: [0, 15, 0], scale: [1, 1.15, 1] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-[22%] right-[7%] z-20"
          >
            <Star size={38} fill="black" strokeWidth={1} />
          </motion.div>

          {/* Decorative Lines */}
          <div className="absolute right-[9%] top-[12%] flex rotate-12 gap-3">
            <span className="h-7 w-1.5 rounded-full bg-black" />
            <span className="mt-2 h-7 w-1.5 rotate-45 rounded-full bg-black" />
            <span className="mt-5 h-7 w-1.5 rotate-90 rounded-full bg-black" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
