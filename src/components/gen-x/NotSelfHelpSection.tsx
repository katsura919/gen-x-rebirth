"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Layout, Heart } from "lucide-react";

const benefits = [
    {
        icon: Shield,
        title: "Reclaim internal authority",
        desc: "Trust your own voice over the noise of expectation.",
    },
    {
        icon: Lock,
        title: "Rebuild boundaries without guilt",
        desc: "Protect your energy as a vital resource, not a luxury.",
    },
    {
        icon: Layout,
        title: "Design a structure that supports you",
        desc: "Create systems that serve your life, not the other way around.",
    },
    {
        icon: Heart,
        title: "Stop managing life through obligation",
        desc: "Move from 'have to' to 'choose to'.",
    },
];

export const NotSelfHelpSection = () => {
    return (
        <section className="bg-warm-cream py-24 px-6">
            <div className="max-w-6xl mx-auto space-y-16">
                <div className="text-center space-y-6 max-w-4xl mx-auto">
                    <h2 className="text-turquoise font-libre font-bold text-sm tracking-widest uppercase">
                        A Different Approach
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-playfair text-deep-plum leading-tight">
                        Gen X Rebirth is <span className="text-muted-rose italic">not</span> self-help. <br />
                        And it’s <span className="text-muted-rose italic">not</span> motivation.
                    </h3>
                    <p className="text-xl md:text-2xl font-playfair text-deep-lavender pt-4">
                        This is a self-restorative reorientation.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 rounded-xl shadow-sm border border-lavender/10 hover:border-turquoise/30 transition-colors text-center group"
                        >
                            <div className="bg-whisper-lavender w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-turquoise/10 transition-colors">
                                <item.icon className="w-8 h-8 text-deep-lavender group-hover:text-turquoise transition-colors" />
                            </div>
                            <h4 className="text-lg font-playfair text-deep-plum mb-3 font-semibold">
                                {item.title}
                            </h4>
                            <p className="text-warm-charcoal/70 font-libre text-sm leading-relaxed">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center pt-8">
                    <p className="text-2xl md:text-3xl font-playfair text-deep-plum">
                        So you can stop surviving and start choosing.
                    </p>
                </div>
            </div>
        </section>
    );
};
