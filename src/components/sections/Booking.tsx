"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, CreditCard, CheckCircle2 } from "lucide-react";
import StripeModal from "../shared/StripeModal";

export default function Booking() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: "Spray Tan",
        date: "",
        time: "",
        message: "",
    });

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [showStripeDemo, setShowStripeDemo] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
    };

    const services = ["Spray Tan", "Sunbed Session", "Tanning Package", "Skin Consultation"];

    return (
        <section id="booking" className="py-24 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-5xl mx-auto bg-neutral-900 rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row luxury-shadow border border-white/5">
                    {/* Left Side - Info */}
                    <div className="md:w-5/12 p-8 md:p-12 bg-primary text-black flex flex-col justify-between">
                        <div>
                            <h3 className="text-3xl font-bold mb-6">Book Your Glow</h3>
                            <p className="text-black/70 mb-8 font-medium">
                                Reserve your spot today and experience the ultimate luxury tanning service. Our experts are ready to help you look your best.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white/20 rounded-2xl">
                                        <Calendar className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-widest font-bold text-black/50">Frequency</p>
                                        <p className="font-bold">Mon - Sat: 9am - 8pm</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white/20 rounded-2xl">
                                        <Clock className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-widest font-bold text-black/50">Quick Turnaround</p>
                                        <p className="font-bold">Last application 7:30pm</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 pt-8 border-t border-black/10">
                            <p className="text-sm font-bold uppercase tracking-widest text-black/40 mb-2">Presentation Only</p>
                            <button
                                onClick={() => setShowStripeDemo(true)}
                                className="flex items-center gap-2 text-sm font-bold hover:translate-x-2 transition-transform duration-300 group"
                            >
                                <CreditCard className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                                Launch Stripe Checkout Demo
                            </button>
                        </div>
                    </div>

                    {/* Right Side - Form */}
                    <div className="md:w-7/12 p-8 md:p-12 bg-white dark:bg-neutral-900">
                        {isSubmitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12"
                            >
                                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-primary mb-2">
                                    <CheckCircle2 className="w-12 h-12" />
                                </div>
                                <h4 className="text-3xl font-bold">Appointment Requested!</h4>
                                <p className="text-foreground/60 max-w-sm">
                                    Your appointment request has been received. Our team will contact you shortly to confirm your booking.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                                    <button
                                        onClick={() => setIsSubmitted(false)}
                                        className="px-8 py-3 border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-black transition-all"
                                    >
                                        Book Another
                                    </button>
                                    <button
                                        onClick={() => setShowStripeDemo(true)}
                                        className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                                    >
                                        <CreditCard className="w-4 h-4" />
                                        Pay via Stripe
                                    </button>
                                </div>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-foreground/50 ml-1">Full Name</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="Jane Doe"
                                            className="w-full bg-neutral-100 dark:bg-neutral-800 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-foreground/50 ml-1">Phone Number</label>
                                        <input
                                            required
                                            type="tel"
                                            placeholder="+1 (234) 567-890"
                                            className="w-full bg-neutral-100 dark:bg-neutral-800 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/50 ml-1">Email Address</label>
                                    <input
                                        required
                                        type="email"
                                        placeholder="jane@example.com"
                                        className="w-full bg-neutral-100 dark:bg-neutral-800 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-foreground/50 ml-1">Service</label>
                                        <select
                                            className="w-full bg-neutral-100 dark:bg-neutral-800 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary/50 transition-all outline-none appearance-none cursor-pointer"
                                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                        >
                                            {services.map(s => <option key={s} value={s}>{s}</option>)}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-foreground/50 ml-1">Preferred Date</label>
                                        <input
                                            required
                                            type="date"
                                            className="w-full bg-neutral-100 dark:bg-neutral-800 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary/50 transition-all outline-none cursor-pointer"
                                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/50 ml-1">Special Message (Optional)</label>
                                    <textarea
                                        rows={3}
                                        placeholder="Anything else we should know?"
                                        className="w-full bg-neutral-100 dark:bg-neutral-800 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary/50 transition-all outline-none resize-none"
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-4 bg-primary text-black font-bold rounded-xl hover:bg-primary-dark transition-all duration-300 transform hover:scale-[1.02] luxury-shadow"
                                >
                                    Confirm Appointment
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>

            {/* Stripe Demo Modal */}
            <StripeModal
                isOpen={showStripeDemo}
                onClose={() => setShowStripeDemo(false)}
                amount="£25.00"
                productName={formData.service || "Luxury Tanning Service"}
            />
        </section>
    );
}
