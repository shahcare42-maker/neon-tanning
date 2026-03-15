"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Star, Zap, Clock, CreditCard } from "lucide-react";
import StripeModal from "../shared/StripeModal";

const services = [
    {
        id: 1,
        name: "Luxury Spray Tan",
        price: "£25.00",
        description: "Premium sunless tanning with natural results. Lasts up to 10 days.",
        image: "/images/services/spray.png",
        icon: <Star className="w-5 h-5" />,
    },
    {
        id: 2,
        name: "Sunbed Session (15m)",
        price: "£15.00",
        description: "High-performance UV tanning for a deeper, long-lasting glow.",
        image: "/images/services/sunbed.png",
        icon: <Clock className="w-5 h-5" />,
    },
    {
        id: 3,
        name: "Elite Tanning Package",
        price: "£85.00",
        description: "5 Spray tans or 100 minutes sunbed time. Best value for regular visitors.",
        image: "/images/services/package.png",
        icon: <Zap className="w-5 h-5" />,
    },
];

export default function Services() {
    const [selectedService, setSelectedService] = useState<any>(null);
    const [showStripe, setShowStripe] = useState(false);

    const handleQuickPay = (service: any) => {
        setSelectedService(service);
        setShowStripe(true);
    };

    return (
        <section id="services" className="py-24 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Our Services</h2>
                    <h3 className="text-4xl md:text-5xl font-bold mb-6">Premium Tanning Solutions</h3>
                    <p className="text-foreground/60 text-lg">
                        Choose from our range of professional tanning services tailored to your skin type and desired results.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden luxury-shadow-hover border border-border/50 flex flex-col"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full text-primary">
                                    {service.icon}
                                </div>
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <button
                                        onClick={() => handleQuickPay(service)}
                                        className="bg-primary text-black px-6 py-2 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2"
                                    >
                                        <CreditCard className="w-4 h-4" />
                                        Quick Pay
                                    </button>
                                </div>
                            </div>
                            <div className="p-8 flex-grow flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <h4 className="text-xl font-bold">{service.name}</h4>
                                    <span className="text-primary font-bold text-lg">{service.price}</span>
                                </div>
                                <p className="text-foreground/60 mb-6 line-clamp-2">
                                    {service.description}
                                </p>
                                <div className="mt-auto space-y-3">
                                    <button
                                        onClick={() => handleQuickPay(service)}
                                        className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/10"
                                    >
                                        <CreditCard className="w-5 h-5" />
                                        Pay via Stripe
                                    </button>
                                    <a
                                        href="#booking"
                                        className="block w-full py-3 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-center font-semibold rounded-xl transition-colors duration-300"
                                    >
                                        Book Appointment
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <StripeModal
                isOpen={showStripe}
                onClose={() => setShowStripe(false)}
                amount={selectedService?.price || ""}
                productName={selectedService?.name || ""}
            />
        </section>
    );
}
