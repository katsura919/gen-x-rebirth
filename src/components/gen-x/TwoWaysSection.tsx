"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";

export const TwoWaysSection = () => {
    return (
        <section className="bg-warm-cream py-24 md:py-32 px-6">
            <div className="max-w-6xl mx-auto space-y-16">

                <h2 className="text-3xl md:text-5xl font-playfair text-deep-plum text-center">
                    Two ways to move forward
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

                    {/* Option 1: Quiz */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="bg-whisper-lavender p-10 rounded-xl space-y-8 flex flex-col items-start border border-lavender/20 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="space-y-4">
                            <span className="text-turquoise text-sm tracking-widest uppercase font-bold font-libre">Option 1</span>
                            <h3 className="text-2xl md:text-3xl font-playfair text-deep-lavender">Take the Free Quiz</h3>
                            <p className="text-warm-charcoal/80 font-libre text-lg">If you want clarity without commitment.</p>
                        </div>

                        <ul className="space-y-2 text-warm-charcoal/70 font-libre text-sm">
                            <li>Understand your stage.</li>
                            <li>Name what’s actually happening.</li>
                            <li>Stop guessing.</li>
                        </ul>

                        <button className="mt-auto bg-deep-lavender hover:bg-deep-lavender/90 text-white font-libre px-8 py-3 rounded-sm uppercase tracking-widest transition-colors w-full md:w-auto">
                            Take the Quiz
                        </button>
                    </motion.div>

                    {/* Option 2: Call */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="bg-deep-plum text-warm-cream p-10 rounded-xl space-y-8 flex flex-col items-start shadow-xl relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-turquoise/10 rounded-full blur-2xl" />

                        <div className="space-y-4 relative z-10">
                            <span className="text-turquoise text-sm tracking-widest uppercase font-bold font-libre">Option 2</span>
                            <h3 className="text-2xl md:text-3xl font-playfair text-white">Book a Call</h3>
                            <p className="text-warm-cream/80 font-libre text-lg">(Only if you're serious)</p>
                        </div>

                        <div className="space-y-4 text-warm-cream/70 font-libre text-sm relative z-10">
                            <p className="italic">This is not a discovery call. This is not motivation.</p>
                            <ul className="space-y-2 list-disc pl-5">
                                <li>You’re ready to own your life transformation</li>
                                <li>You’re done outsourcing your authority</li>
                                <li>You want structure, not platitudes</li>
                                <li>You’re willing to change how your life is set up</li>
                            </ul>
                        </div>

                        <Link
                            href="https://calendly.com/genxrebirth"
                            target="_blank"
                            className="mt-auto bg-turquoise hover:bg-turquoise/90 text-deep-plum font-bold font-libre px-8 py-3 rounded-sm uppercase tracking-widest transition-colors w-full md:w-auto flex items-center justify-center gap-2 relative z-10"
                        >
                            <Calendar className="w-5 h-5" />
                            <span>Book a Call</span>
                        </Link>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};
