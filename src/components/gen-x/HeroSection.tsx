"use client";

import { motion } from "framer-motion";

const lines = [
    "You were taught to be strong.",
    "Low-maintenance.",
    "Grateful.",
    "You learned how to survive.",
    "No one taught you how to arrive.",
];

export const HeroSection = () => {
    return (
        <section className="min-h-screen w-full bg-deep-plum flex flex-col items-center justify-center px-6 relative overflow-hidden">
            {/* Background Texture/Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-deep-plum via-deep-plum to-[#15121E] opacity-50 z-0" />

            {/* Subtle Grain Overlay (Optional, using CSS or Image) */}
            <div className="absolute inset-0 opacity-5 pointer-events-none z-0 mix-blend-overlay"
                style={{ backgroundImage: 'url("/noise.png")' }} // Assuming we might add noise later, or use CSS radial gradient
            ></div>

            <div className="z-10 max-w-3xl w-full text-center space-y-12">
                <div className="space-y-6">
                    {lines.map((line, index) => (
                        <motion.p
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.8,
                                delay: index * 0.4 + 0.5, // Initial delay + stagger
                                ease: "easeOut",
                            }}
                            className="text-xl md:text-3xl font-light text-whisper-lavender/90 font-playfair tracking-wide leading-relaxed"
                        >
                            {line}
                        </motion.p>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3.5, duration: 1.5 }}
                    className="pt-12 md:pt-20 space-y-4"
                >
                    <h2 className="text-lg md:text-xl text-turquoise/80 uppercase tracking-[0.2em] font-libre">
                        Gen X Rebirth
                    </h2>
                    <p className="text-base md:text-lg text-warm-cream/70 font-libre max-w-xl mx-auto leading-loose">
                        For women who are done living in reaction mode—and ready to rebuild a life that actually fits who they are now.
                    </p>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 5, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2"
            >
                <div className="w-[1px] h-16 bg-gradient-to-b from-turquoise/0 via-turquoise/50 to-turquoise/0" />
            </motion.div>
        </section>
    );
};
