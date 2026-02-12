"use client";

import { motion } from "framer-motion";

export const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-warm-cream py-24 px-6 border-t border-lavender/20">
            <div className="max-w-4xl mx-auto text-center space-y-16">

                <div className="space-y-6">
                    <h2 className="text-turquoise font-libre font-bold text-sm tracking-widest uppercase">
                        Final Word
                    </h2>
                    <div className="space-y-2 text-xl md:text-2xl font-libre text-warm-charcoal/80">
                        <p>You are not too old.</p>
                        <p>You are not too late.</p>
                        <p>You are not asking for too much.</p>
                    </div>
                    <p className="text-3xl md:text-5xl font-playfair text-deep-plum pt-4">
                        You are at a <span className="text-turquoise italic">threshold</span>.
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="bg-whisper-lavender/50 p-8 rounded-xl inline-block mx-auto"
                >
                    <p className="text-lg md:text-xl font-libre text-deep-plum italic max-w-2xl">
                        Gen X Rebirth is what happens when a woman stops surviving and starts choosing.
                    </p>
                </motion.div>

                <div className="pt-12 text-sm text-warm-charcoal/40 font-libre">
                    &copy; {year} Gen X Rebirth. All rights reserved.
                </div>

            </div>
        </footer>
    );
};
