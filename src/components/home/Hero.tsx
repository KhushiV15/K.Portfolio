"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function Hero() {
  return (
    <section className="relative w-full bg-background min-h-[90vh] overflow-hidden">

      {/* MAIN CONTAINER (same as header for alignment) */}
      <div className="max-w-[1500px] w-full mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-8 items-center min-h-screen">

        {/* LEFT CONTENT */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-start space-y-6 lg:pr-2 pl-[2px] lg:translate-x-16"
        >
          {/* Intro */}
          <motion.p
            variants={itemVariants}
            className="font-serif text-xl md:text-2xl text-foreground/80 font-medium"
          >
            Hey. I&apos;m Khushi,
          </motion.p>

          {/* Heading */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-start leading-[0.9]"
          >
            {/* A UI/UX */}
            <h1 className="font-heading font-semibold text-[3rem] sm:text-[4.2rem] md:text-[5rem] lg:text-[4.5vw] xl:text-[6rem] tracking-[-0.05em] text-foreground">
              A UI
              <span className="inline-block scale-y-[0.885] mx-[2px] translate-y-[1px]">
                /
              </span>
              UX
            </h1>

            {/* & Frontend */}
            <h2 className="font-serif italic font-normal text-[2.3rem] sm:text-[3.2rem] md:text-[3.6rem] lg:text-[3.5vw] xl:text-[4.5rem] tracking-[-0.01em] text-foreground/70 -mt-1 ml-[2px]">
              &amp; Full-Stack
            </h2>

            {/* Developer */}
            <h1 className="font-heading font-semibold text-[3.1rem] sm:text-[4.3rem] md:text-[5.2rem] lg:text-[4.8vw] xl:text-[6.2rem] tracking-[-0.05em] text-foreground -mt-[2px]">
              Developer
            </h1>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-base md:text-lg xl:text-xl text-foreground/70 max-w-md xl:max-w-lg leading-relaxed"
          >
            Transforming ideas into stunning visuals — UI/UX and frontend design that captivates, engages, and delivers results.
          </motion.p>

          {/* CTA */}
          <motion.div variants={itemVariants} className="pt-4">
            <button
              onClick={() => {
                document.getElementById("contact")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}

              className="group inline-flex items-center gap-3 bg-foreground text-background rounded-full pl-6 pr-[6px] py-[6px] hover:scale-[1.03] active:scale-95 transition-all duration-300 shadow-lg shadow-foreground/10"
            >
              <span className="font-heading font-bold text-xs md:text-sm tracking-widest uppercase pr-2">
                Contact me
              </span>
              <div className="w-9 h-9 rounded-full bg-background text-foreground flex items-center justify-center">
                <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
              </div>
            </button>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <div className="flex items-start justify-end lg:h-screen">
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative w-full h-[500px] lg:h-full bg-[#D1CFCA] rounded-b-full overflow-hidden shadow-lg"
          >
            <Image
              src="/media/khphoto.png"
              alt="Khushi Vishwakarma"
              fill
              className="object-cover object-top"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}