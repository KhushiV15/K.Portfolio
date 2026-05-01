"use client";

import { motion } from "framer-motion";
import { FaLinkedinIn, FaGithub, FaEnvelope } from "react-icons/fa";

export default function Footer() {
    return (
        <footer
            id="contact"
            className="w-full pt-20 pb-14 border-t border-foreground/10 bg-background"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center gap-8">

                {/* ICONS */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex items-center gap-5"
                >
                    {/* LinkedIn */}
                    <a
                        href="https://www.linkedin.com/in/khushivishwakarma15/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group w-11 h-11 rounded-full border border-foreground/20 flex items-center justify-center text-foreground/70 hover:text-background hover:bg-foreground hover:scale-105 transition-all duration-300"
                    >
                        <FaLinkedinIn className="text-base group-hover:scale-110 transition-transform duration-300" />
                    </a>

                    {/* GitHub */}
                    <a
                        href="https://github.com/KhushiV15"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group w-11 h-11 rounded-full border border-foreground/20 flex items-center justify-center text-foreground/70 hover:text-background hover:bg-foreground hover:scale-105 transition-all duration-300"
                    >
                        <FaGithub className="text-base group-hover:scale-110 transition-transform duration-300" />
                    </a>

                    {/* Email */}
                    <a
                        href="mailto:khushivishwakarma.145@gmail.com"
                        className="group w-11 h-11 rounded-full border border-foreground/20 flex items-center justify-center text-foreground/70 hover:text-background hover:bg-foreground hover:scale-105 transition-all duration-300"
                    >
                        <FaEnvelope className="text-base group-hover:scale-110 transition-transform duration-300" />
                    </a>
                </motion.div>

                {/* DIVIDER */}
                <div className="w-full max-w-sm h-px bg-foreground/10" />

                {/* TEXT */}
                <p className="text-xs md:text-sm text-foreground/40 text-center tracking-wide">
                    © {new Date().getFullYear()} Khushi Vishwakarma. All rights reserved.
                </p>

            </div>
        </footer>
    );
}