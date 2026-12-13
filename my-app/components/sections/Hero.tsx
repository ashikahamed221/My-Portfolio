
"use client";

import dynamic from "next/dynamic";
import RotatingText from "@/components/ui/RotatingText";
import StarBorder from "@/components/ui/StarBorder";
import { FaReact,FaNodeJs } from "react-icons/fa";
import { RiNextjsFill } from "react-icons/ri";
import { SiMongodb,SiExpress  } from "react-icons/si";



const Lanyard = dynamic(
    () => import("@/components/ui/Lanyard"),
    {
        ssr: false,
        loading: () => (
            <div className="h-[550px] w-full animate-pulse rounded-2xl bg-gray-100" />
        ),
    }
);

export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen overflow-hidden bg-white"
        >
            <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-8 px-6 pt-28 lg:grid-cols-2 lg:px-12 lg:pt-20">

                {/* LEFT SIDE */}
                <div className="z-10 flex flex-col justify-center">

                    <div className="mb-6 flex items-center gap-3">
                        <span className="h-2.5 w-2.5 rounded-full bg-gray-500" />
                        <p className="text-sm font-semibold uppercase tracking-[0.25em]">
                            Full Stack Developer
                        </p>
                    </div>

                    <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl xl:text-6xl">
                        Creative
                        <span className="block text-gray-500">
                            <RotatingText
                                texts={[
                                    "Thinking.",
                                    "Coding.",
                                    "Development.",
                                ]}
                                mainClassName="inline-flex overflow-hidden"
                                staggerFrom="last"
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                exit={{ y: "-120%" }}
                                staggerDuration={0.025}
                                splitLevelClassName="overflow-hidden"
                                transition={{
                                    type: "spring",
                                    damping: 30,
                                    stiffness: 400,
                                }}
                                rotationInterval={2500}
                            />
                        </span>
                    </h1>

                    <p className="mt-7 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
                        I build modern, responsive and interactive web
                        applications by combining creativity, clean code
                        and modern technologies.
                    </p>

                    {/* CTA BUTTONS */}
                    <div className="mt-9 flex flex-wrap items-center gap-5">

                        <StarBorder
                            as="a"
                            href="/Ashik_Ahamed_FS_Resume.pdf"
                            download="Ashik_Ahamed_FS_Resume.pdf"
                            target="_blank"
                            color="#111111"

                            className="font-semibold"
                        >
                            ✦ Resume
                        </StarBorder>

                        <StarBorder
                            as="a"
                            href="/resume.pdf"
                            target="_blank"
                            color="#FFFFFF"

                            className="font-semibold"
                        >
                            <span> See my Work↗</span>
                        </StarBorder>
                        {/* <a
              href="#projects"
              className="inline-flex items-center gap-3 rounded-full border border-black px-7 py-4 font-semibold transition-all duration-300 hover:bg-black hover:text-white"
            >
              See My Work
              <span>↗</span>
            </a> */}

                    </div>

                    {/* TECHNOLOGIES */}
                    <div className="mt-16 flex flex-wrap items-center gap-x-3 gap-y-4 text-sm font-medium text-gray-600">
                        <FaReact /><span>React</span>
                        
                        <span className="h-6 w-px bg-gray-300" />
                        <RiNextjsFill /><span>Next.js</span>
                        <span className="h-6 w-px bg-gray-300" />
                        <SiMongodb /><span>MongoDB</span>
                        <span className="h-6 w-px bg-gray-300" />
                        <FaNodeJs /><span>Node.js</span>
                        <span className="h-6 w-px bg-gray-300" />
                        <SiExpress /><span>Express.js</span>
                        
                    </div>

                </div>

                {/* RIGHT SIDE - LANYARD */}
                <div className="relative flex h-[550px] w-full items-center justify-center lg:h-[700px]">
                    <Lanyard
                        frontImage="/images/id-card-front.svg"
                        cardColor="#ffffff"
                        orientation="portrait"
                        finish="glossy"
                        metal="silver"
                        interactive={true}
                        intro={true}
                        gravity={1}
                        damping={0.5}
                        breeze={0.3}
                    />
                </div>

            </div>
        </section>
    );
}
