"use client";

import { motion } from "framer-motion";

export const MomentOfChoiceSection = () => {
    return (
        <section className="bg-deep-plum py-32 px-6 text-white text-center">
            <div className="max-w-4xl mx-auto space-y-16">

                <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-playfair leading-tight"
                >
                    This is the moment of choice.
                </motion.h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Old Path */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }} // Changed direction for separation
                        whileInView={{ opacity: 0.6, x: 0 }} // Keep opacity lower
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-4 text-right border-r border-white/10 pr-6 md:pr-12"
                    >
                        <h4 className="text-sm font-bold tracking-widest uppercase text-white/50 font-libre mb-6">Option A</h4>
                        <p className="text-lg font-libre text-white/60">Keep pushing and calling it strength</p>
                        <p className="text-lg font-libre text-white/60">Keep waiting for the “right time”</p>
                        <p className="text-lg font-libre text-white/60">Keep telling yourself this is just how life is</p>
                    </motion.div>

                    {/* New Path */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="space-y-6 text-left pl-6 md:pl-12"
                    >
                        <h4 className="text-sm font-bold tracking-widest uppercase text-turquoise font-libre mb-6">Option B</h4>
                        <p className="text-2xl md:text-3xl font-playfair text-white leading-relaxed">
                            Or you can decide that your next chapter belongs to you.
                        </p>
                    </motion.div>
                </div>

            </div>
        </section>
    );
};
