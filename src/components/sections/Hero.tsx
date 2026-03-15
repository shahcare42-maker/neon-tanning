"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
            {/* Background Image Overlay */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
                style={{
                    backgroundImage: `url('/hero_bg.png')`,
                }}
            >
                <div className="absolute inset-0 bg-black/40 bg-gradient-to-r from-black/60 to-transparent" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1 px-4 rounded-full bg-primary/20 border border-primary/30 text-primary text-sm font-semibold tracking-wider uppercase mb-6 backdrop-blur-sm">
                            Luxury Tanning Experience
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
                            Glow With <span className="text-primary italic">Confidence</span>
                        </h1>
                        <p className="text-xl text-white/80 mb-10 leading-relaxed max-w-2xl">
                            At NEON TANNING we provide professional tanning services designed to give you a natural, beautiful glow. Whether you're preparing for a holiday, an event, or simply want to look your best, our expert tanning solutions help you achieve the perfect sun-kissed look safely and professionally.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="#booking"
                                className="inline-flex items-center justify-center px-8 py-4 bg-primary hover:bg-primary-dark text-black font-bold rounded-full transition-all duration-300 transform hover:scale-105 luxury-shadow"
                            >
                                Book Appointment
                            </a>
                            <a
                                href="#services"
                                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white/30 hover:border-primary text-white font-bold rounded-full transition-all duration-300 backdrop-blur-sm"
                            >
                                View Services
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Floating decorative elements */}
            <div className="absolute bottom-10 right-10 hidden lg:block">
                <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-24 h-24 border border-primary/30 rounded-full flex items-center justify-center backdrop-blur-sm"
                >
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xs text-center p-2">
                        PREMIUM QUALITY
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
