"use client";

import { motion } from "framer-motion";

export const TheRealIssueSection = () => {
    return (
        <section className="bg-warm-cream py-24 px-6 flex flex-col items-center">
            <div className="max-w-4xl mx-auto w-full space-y-20">

                {/* Header */}
                <div className="text-center space-y-6">
                    <h2 className="text-turquoise font-libre font-bold text-sm tracking-widest uppercase">
                        No sugarcoating
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-playfair text-deep-plum">
                        The Real Issue
                    </h3>
                </div>

                {/* Not Broken Statements */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    {[
                        "Your motivation isn’t broken.",
                        "Your discipline isn’t broken.",
                        "Your mindset isn’t broken."
                    ].map((text, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.2, duration: 0.6 }}
                            viewport={{ once: true }}
                            className="py-4 border-b border-lavender/30 md:border-b-0 md:border-r last:border-0"
                        >
                            <p className="text-lg font-libre text-warm-charcoal/80 font-medium">{text}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Central Insight */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="bg-deep-plum text-warm-cream p-12 rounded-2xl text-center space-y-10 shadow-xl relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-deep-plum via-deep-plum to-[#15121E]" />

                    <div className="relative z-10 space-y-8">
                        <h4 className="text-2xl md:text-3xl font-playfair leading-relaxed">
                            Your internal authority was outsourced a long time ago.
                        </h4>

                        <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-16 text-turquoise/90 font-libre tracking-wide uppercase text-sm font-bold">
                            <span>Safety = Usefulness</span>
                            <span>Love = Self-erasure</span>
                            <span>Stability = Control</span>
                        </div>
                    </div>
                </motion.div>

                {/* Conclusion */}
                <div className="text-center max-w-2xl mx-auto space-y-4">
                    <p className="text-lg font-libre text-warm-charcoal/70">
                        Gen X Rebirth restores what was never taught:
                    </p>
                    <p className="text-2xl md:text-3xl font-playfair text-deep-lavender">
                        how to trust yourself without collapsing your life.
                    </p>
                </div>

            </div>
        </section>
    );
};
