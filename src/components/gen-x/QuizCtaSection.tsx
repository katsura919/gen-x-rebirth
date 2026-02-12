"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const QuizCtaSection = () => {
    return (
        <section className="bg-soft-sage/20 py-24 px-6 relative overflow-hidden">
            <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="space-y-6"
                >
                    <h2 className="text-sm font-bold tracking-widest text-turquoise uppercase font-libre">
                        Before you go any further
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-playfair text-deep-plum leading-tight">
                        Take the free quiz
                    </h3>
                    <p className="text-lg md:text-xl font-libre text-warm-charcoal/80 max-w-2xl mx-auto leading-relaxed">
                        This quiz helps you identify where you’re stuck in the
                        <span className="font-semibold text-deep-lavender"> Escape → Arrival </span>
                        cycle and what kind of rebirth you’re actually in.
                        <br className="hidden md:block" />
                        Not everyone is at the same stage. Clarity matters.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <button className="bg-turquoise hover:bg-turquoise/80 text-white font-libre text-lg font-bold py-4 px-10 rounded-sm uppercase tracking-widest transition-all shadow-md hover:shadow-lg flex items-center gap-4 mx-auto group">
                        <span>Take the Free Quiz</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <p className="text-sm text-warm-charcoal/60 mt-4 font-libre">
                        (2–3 minutes. Private. No pressure.)
                    </p>
                </motion.div>
            </div>

            {/* Decorative blurred circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-turquoise/5 rounded-full blur-3xl -z-1" />
        </section>
    );
};
