"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Bhavrah Mobile App",
    category: "UI/UX Design",
    description:
      "Conceptualized core brand identity and designed 13 high-fidelity screens in Figma for a live beta launch.",
    link: "#",
    image: "/media/bhavrah.png",
  },
  {
    title: "Stat.Pop Dashboard",
    category: "React & Data Visualization",
    description:
      "Dynamic data visualization pipeline built at DRDO using React, Flask, Pandas, and Matplotlib.",
    link: "#",
    image: "/media/statpop.png",
  },
];

export default function Portfolio() {
  return (
    <section className="py-24 lg:py-32 bg-background border-t border-foreground/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* HEADER */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-end gap-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter uppercase"
          >
            Projects
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-foreground/60 max-w-sm font-light text-lg"
          >
            A showcase of recent design explorations and engineering projects.
          </motion.p>
        </div>

        {/* PROJECTS */}
        <div className="grid grid-cols-1 gap-16 md:gap-24">
          {projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.link}
              target={project.link !== "#" ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group block"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              {/* COVER IMAGE */}
              <div className="relative aspect-[4/3] md:aspect-[21/9] w-full overflow-hidden rounded-[2rem] border border-foreground/10 mb-8">

                {/* IMAGE */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
                />

                {/* GRADIENT OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-80 group-hover:opacity-100 transition duration-500" />

                {/* CATEGORY BADGE */}
                <div className="absolute bottom-4 left-4 px-4 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-sm border border-white/20">
                  {project.category}
                </div>
              </div>

              {/* TEXT CONTENT */}
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 border-b border-foreground/10 pb-8 group-hover:border-foreground/30 transition-colors">
                <div>
                  <h3 className="font-heading text-3xl md:text-4xl font-bold mb-2">
                    {project.title}
                  </h3>
                  <p className="text-foreground/60 max-w-xl text-lg font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}