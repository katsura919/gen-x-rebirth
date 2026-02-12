"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const items = [
    "The emotional anchor",
    "The responsible one",
    "The one who figures it out",
    "The one who carries the weight",
];

export const ThisIsForYouSection = () => {
    return (
        <section className="bg-warm-cream py-24 md:py-32 px-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                {/* Left Column: Heading & Intro */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <div className="space-y-4">
                        <h2 className="text-turquoise text-sm tracking-widest uppercase font-bold font-libre">
                            This is for you if...
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-playfair text-warm-charcoal leading-tight">
                            You’re not falling apart. <br />
                            <span className="text-deep-lavender italic opacity-80">You’re held together too tightly.</span>
                        </h3>
                    </div>

                    <p className="text-lg md:text-xl font-libre text-warm-charcoal/80 leading-relaxed">
                        You’ve spent decades being:
                    </p>

                    <ul className="space-y-6">
                        {items.map((item, index) => (
                            <motion.li
                                key={index}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                viewport={{ once: true }}
                                className="flex items-center space-x-4 group"
                            >
                                <span className="h-px w-8 bg-turquoise group-hover:w-12 transition-all duration-300" />
                                <span className="text-xl font-playfair text-warm-charcoal">{item}</span>
                            </motion.li>
                        ))}
                    </ul>
                    <p className="text-lg md:text-xl font-libre text-warm-charcoal/60 leading-relaxed italic pl-12">
                        ...quietly
                    </p>
                </motion.div>

                {/* Right Column: The Realization */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="bg-white p-10 md:p-14 rounded-2xl shadow-xl border-l-4 border-turquoise relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-lavender/20 rounded-full blur-2xl" />

                    <blockquote className="space-y-8 relative z-10">
                        <p className="text-2xl md:text-3xl font-playfair text-deep-plum leading-relaxed">
                            "And now something in you is saying: <br />
                            <span className="text-turquoise">I can’t keep doing life this way.</span>"
                        </p>

                        <div className="space-y-2">
                            <p className="text-lg text-warm-charcoal/70 font-libre">Not dramatically.</p>
                            <p className="text-lg text-warm-charcoal/70 font-libre">Not impulsively.</p>
                            <p className="text-xl text-deep-lavender font-playfair italic">Just… honestly.</p>
                        </div>
                    </blockquote>
                </motion.div>
            </div>
        </section>
    );
};
