"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";

const items = [
    "Loyalty to old roles that no longer fit",
    "Fear of disappointing people who benefited from your over-giving",
    "Confusing self-sacrifice with being a good woman",
    "Believing rest must be earned",
    "Waiting for permission to choose yourself",
];

export const WhatKeepsYouStuckSection = () => {
    return (
        <section className="bg-whisper-lavender py-24 px-6 relative overflow-hidden">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-deep-lavender/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-turquoise/5 rounded-full blur-3xl" />

            <div className="max-w-4xl mx-auto space-y-16 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center space-y-6"
                >
                    <h2 className="text-turquoise font-libre font-bold text-sm tracking-widest uppercase">
                        Hidden Barriers
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-playfair text-deep-plum leading-tight">
                        What keeps you stuck
                        <br />
                        <span className="text-deep-lavender text-2xl md:text-3xl italic">(without you realizing it?)</span>
                    </h3>
                </motion.div>

                <div className="grid grid-cols-1 gap-6 max-w-2xl mx-auto">
                    {items.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="flex items-start space-x-4 bg-white/60 p-6 rounded-lg shadow-sm backdrop-blur-sm border border-white/50"
                        >
                            <div className="bg-muted-rose/10 p-2 rounded-full mt-1">
                                <X className="w-5 h-5 text-muted-rose" />
                            </div>
                            <p className="text-lg font-libre text-warm-charcoal/90 leading-relaxed">
                                {item}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center max-w-2xl mx-auto space-y-4 pt-8"
                >
                    <p className="text-lg text-warm-charcoal/70 font-libre">
                        You’re not afraid of change.
                    </p>
                    <p className="text-xl md:text-2xl font-playfair text-deep-plum">
                        You’re afraid of what will shift if you stop holding everything together.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
