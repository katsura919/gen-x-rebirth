"use client";

import { motion } from "framer-motion";

export const BridgeSection = () => {
    return (
        <section className="bg-deep-plum py-32 px-6 flex items-center justify-center text-center">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="max-w-3xl space-y-6"
            >
                <h3 className="text-2xl md:text-4xl font-playfair text-warm-cream leading-relaxed">
                    If you’re reading this and feel <span className="text-turquoise italic">seen</span>…
                </h3>
                <p className="text-turquoise uppercase tracking-[0.2em] text-sm md:text-base font-bold font-libre cursor-pointer animate-pulse">
                    Keep scrolling.
                </p>
                <p className="text-whisper-lavender/60 font-libre italic text-lg">
                    Because this part matters.
                </p>
            </motion.div>
        </section>
    );
};
