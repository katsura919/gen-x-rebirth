"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";

export const WhatsHappeningSection = () => {
    return (
        <section className="bg-whisper-lavender pt-24 pb-0 relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-6 pb-24 space-y-20">

                {/* Header */}
                <div className="text-center space-y-6 max-w-3xl mx-auto">
                    <h2 className="text-turquoise font-libre font-bold text-sm tracking-widest uppercase">
                        What’s really happening
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-playfair text-deep-plum leading-tight">
                        (And why it feels so confusing)
                    </h3>
                    <div className="flex flex-col md:flex-row justify-center gap-6 pt-8 text-warm-charcoal/80 font-libre text-lg">
                        <div className="flex items-center gap-2">
                            <X className="w-5 h-5 text-muted-rose" />
                            <span>You’re not lazy.</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <X className="w-5 h-5 text-muted-rose" />
                            <span>You’re not broken.</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <X className="w-5 h-5 text-muted-rose" />
                            <span>You’re not failing midlife.</span>
                        </div>
                    </div>
                    <p className="text-xl md:text-2xl font-playfair text-deep-lavender pt-8">
                        You’re experiencing the cost of long-term over-giving.
                    </p>
                </div>

                {/* 2x2 Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                        { title: "Regulate everyone else", desc: "Managing emotions that aren't yours." },
                        { title: "Stay useful to stay safe", desc: "Believing your value is what you provide." },
                        { title: "Push past your own signals", desc: "Ignoring exhaustion until you collapse." },
                        { title: "Confuse endurance with strength", desc: "Thinking suffering is a badge of honor." },
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-lavender/20"
                        >
                            <h4 className="text-xl font-playfair text-deep-plum mb-2">{item.title}</h4>
                            <p className="text-warm-charcoal/70 font-libre">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Why content */}
                <div className="max-w-3xl mx-auto space-y-6 text-center">
                    <p className="text-lg text-warm-charcoal/80 font-libre">
                        Your nervous system is still in “hold it together” mode—even though the danger has changed.
                    </p>
                    <ul className="space-y-2 text-warm-charcoal/70 font-libre italic">
                        <li>That’s why rest feels uncomfortable.</li>
                        <li>That’s why guilt shows up when you slow down.</li>
                        <li>That’s why you feel both exhausted and angry.</li>
                    </ul>
                </div>
            </div>

            {/* Dark Statement Strip */}
            <div className="bg-deep-plum py-24 px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="space-y-4"
                >
                    <p className="text-turquoise text-lg font-libre tracking-widest uppercase mb-4">The Truth</p>
                    <h3 className="text-3xl md:text-5xl font-playfair text-warm-cream">
                        Nothing is wrong with you.
                    </h3>
                    <h3 className="text-3xl md:text-5xl font-playfair text-deep-lavender">
                        Your system is outdated.
                    </h3>
                </motion.div>
            </div>
        </section>
    );
};
