"use client";

import { motion } from "framer-motion";
import {
  SiPython,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiFigma,
  SiFlask,
  SiCplusplus,
  SiMysql,
  SiPandas,
} from "react-icons/si";

const skills = [
  { name: "Python", icon: SiPython },
  { name: "TypeScript", icon: SiTypescript },
  { name: "React.js", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Figma", icon: SiFigma },
  { name: "Flask", icon: SiFlask },
  { name: "C++", icon: SiCplusplus },
  { name: "MySQL", icon: SiMysql },
  { name: "Pandas", icon: SiPandas },
];

export default function SkillsSection() {
  return (
    <section className="w-full py-16 md:py-20 bg-background">

      <div className="max-w-[1500px] mx-auto px-10 lg:px-24">

        {/* Header */}
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <h3 className="text-sm md:text-base font-heading font-semibold tracking-widest uppercase text-foreground/70">
            Skills
          </h3>
          <p className="hidden md:block text-sm text-foreground/50">
            Technologies I work with
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 border border-foreground/10 rounded-2xl overflow-hidden">

          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                viewport={{ once: true }}
                className="group flex items-center justify-center gap-3 h-16 sm:h-20 
                           border-r border-b border-foreground/10 
                           text-foreground/80 font-medium text-sm sm:text-base
                           hover:bg-foreground/5 transition-all duration-200"
              >
                {/* Icon */}
                <Icon className="text-lg sm:text-xl opacity-80 group-hover:opacity-100" />

                {/* Text */}
                <span>{skill.name}</span>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}