"use client";

import { motion } from "framer-motion";

const quotes = [
    "I’m tired, but I don’t know how to stop.",
    "Every time I slow down, guilt shows up.",
    "Once this phase is over, I’ll finally breathe—but the phase never ends.",
    "I don’t even know what I want anymore.",
    "I just know I don’t want this.",
];

export const InternalDialogueSection = () => {
    return (
        <section className="bg-warm-cream py-24 md:py-32 px-6">
            <div className="max-w-6xl mx-auto space-y-20">
                <div className="text-center space-y-4">
                    <h2 className="text-turquoise font-libre font-bold text-sm tracking-widest uppercase">
                        The Unspoken Truth
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-playfair text-deep-plum">
                        The internal dialogue you don’t say out loud
                    </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {quotes.map((quote, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                            viewport={{ once: true }}
                            className={`p-8 rounded-xl bg-white/80 backdrop-blur-sm shadow-sm border border-lavender/30 hover:shadow-md transition-all
                ${index === 2 ? "md:col-span-2 lg:col-span-1" : ""}
                ${index === 4 ? "md:col-span-2 lg:col-span-1" : ""}
              `}
                        >
                            <p className="text-xl md:text-2xl font-playfair italic text-deep-plum leading-relaxed">
                                “{quote}”
                            </p>
                        </motion.div>
                    ))}
                </div>

                <div className="max-w-3xl mx-auto text-center space-y-6 pt-8">
                    <p className="text-lg md:text-xl font-libre text-warm-charcoal/80">
                        You did everything you were supposed to do.
                        <br />
                        And still, something feels off.
                    </p>
                    <p className="text-2xl font-playfair text-deep-lavender">
                        That’s not ingratitude. That’s awareness.
                    </p>
                </div>
            </div>
        </section>
    );
};
