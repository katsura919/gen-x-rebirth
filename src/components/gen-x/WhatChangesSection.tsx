"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export const WhatChangesSection = () => {
    return (
        <section className="bg-soft-sage/20 py-24 px-6 relative overflow-hidden">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                {/* Left: Heading */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <div className="space-y-4">
                        <h2 className="text-turquoise font-libre font-bold text-sm tracking-widest uppercase">
                            The Transformation
                        </h2>
                        <h3 className="text-3xl md:text-5xl font-playfair text-deep-plum leading-tight">
                            What changes when you do this work
                        </h3>
                    </div>

                    <div className="space-y-2 text-lg text-warm-charcoal/80 font-libre">
                        <p>Life doesn’t become louder.</p>
                        <p className="font-playfair text-deep-lavender text-2xl italic">It becomes quieter.</p>
                    </div>
                </motion.div>

                {/* Right: List */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="bg-white p-10 rounded-2xl shadow-sm border border-soft-sage/30 space-y-8"
                >
                    <h4 className="text-xl font-playfair text-deep-plum">You notice:</h4>
                    <ul className="space-y-4">
                        {[
                            "Your body calms down",
                            "Your decisions get cleaner",
                            "Your “no” no longer needs explaining",
                            "Your home feels like a refuge, not a demand"
                        ].map((item, idx) => (
                            <li key={idx} className="flex items-start gap-4">
                                <Check className="w-6 h-6 text-turquoise shrink-0" />
                                <span className="text-warm-charcoal/90 font-libre">{item}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="pt-6 border-t border-gray-100 space-y-2">
                        <p className="text-warm-charcoal/60 font-libre italic">You stop proving your worth.</p>
                        <p className="text-warm-charcoal/60 font-libre italic">You stop managing everyone else’s emotions.</p>
                        <p className="text-warm-charcoal/60 font-libre italic">You stop earning rest.</p>
                    </div>

                    <div className="pt-4">
                        <p className="text-xl md:text-2xl font-playfair text-deep-plum text-center bg-whisper-lavender/50 py-4 rounded-lg">
                            You live from dignity instead of depletion.
                        </p>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};
