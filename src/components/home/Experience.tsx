"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    role: "UI/UX Developer",
    company: "Bhavrah",
    date: "Jan 2026 – Present",
    description: "Spearheaded end-to-end UI/UX design for the Bhavrah mobile application using Figma, conceptualizing the core brand identity, logo, and 13 high-fidelity screens. Guided the application from initial concept into a live beta testing phase in preparation for public launch. Developed a supporting web application for dynamic data visualization using Flask, Pandas, and Matplotlib."
  },
  {
    role: "Open Source Contributor",
    company: "BugSphere",
    date: "Open Source",
    description: "Developed and improved the site for BugSphere's platform using TypeScript. Contributed to the bugsphere-ui repository, collaborating with the team on UI enhancements. Optimized performance, accessibility, and responsiveness of the blog page."
  },
  {
    role: "Software Engineer Intern",
    company: "DRDO",
    date: "May 2024 – July 2024",
    description: "Developed a web application for dynamic data visualization using Flask, Pandas, and Matplotlib. Designed and implemented a user-friendly, responsive interface with HTML and CSS while ensuring a seamless user experience."
  }
];

export default function Experience() {
  return (
    <section className="pt-12 pb-24 lg:pt-10 lg:pb-32 border-t border-foreground/5 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">

          {/* Left Column - Sticky */}
          <div className="lg:col-span-5 relative">
            <div className="lg:sticky lg:top-40">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="font-heading text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter leading-[1.05] text-foreground uppercase"
              >
                Crafting Complete<br />
                <span className="italic font-serif text-[1.1em] lowercase mx-[-0.05em] text-foreground/80 font-normal">Digital</span><br />
                Experiences
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mt-8 text-lg text-foreground/60 max-w-sm"
              >
                Bridging the gap between intuitive UI/UX design and scalable full-stack engineering to build products from the ground up.
              </motion.p>
            </div>
          </div>

          {/* Right Column - Scrolling */}
          <div className="lg:col-span-6 lg:col-start-7 space-y-16 lg:space-y-24 pt-8 lg:pt-0">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-150px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                className="group border-t border-foreground/10 pt-8"
              >
                <div className="flex flex-col mb-6 gap-2">
                  <span className="font-sans text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-foreground/40">{exp.date}</span>
                  <h3 className="font-heading text-3xl md:text-4xl font-bold text-foreground">{exp.role}</h3>
                  <h4 className="font-sans text-xl italic font-medium text-foreground/80">{exp.company}</h4>
                </div>
                <p className="font-sans text-lg text-foreground/70 leading-relaxed font-light">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
