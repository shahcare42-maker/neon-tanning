import React from "react";
import Link from "next/link";
import { Phone, Mail, Instagram, Facebook, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-neutral-900 text-white py-20 border-t border-white/5">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center font-bold text-black text-xl">
                                N
                            </div>
                            <span className="text-xl font-bold tracking-tight">
                                NEON <span className="text-primary">TANNING</span>
                            </span>
                        </Link>
                        <p className="text-white/60 leading-relaxed">
                            NEON TANNING offers premium tanning services designed to help you achieve a natural, radiant glow. Our professional treatments and high-quality tanning products ensure safe, beautiful results for every client.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:text-black transition-all">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:text-black transition-all">
                                <Facebook className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            <li><a href="#services" className="text-white/60 hover:text-primary transition-colors">Services</a></li>
                            <li><a href="#products" className="text-white/60 hover:text-primary transition-colors">Products</a></li>
                            <li><a href="#booking" className="text-white/60 hover:text-primary transition-colors">Book Appointment</a></li>
                            <li><a href="#" className="text-white/60 hover:text-primary transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Services</h4>
                        <ul className="space-y-4 text-white/60">
                            <li>Spray Tanning</li>
                            <li>Sunbed Sessions</li>
                            <li>Tanning Packages</li>
                            <li>Exfoliation Care</li>
                            <li>Aftercare Products</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-primary mt-1" />
                                <span className="text-white/60">123 Luxury Way, Beauty District,<br />London, SW1A 1AA</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-primary" />
                                <span className="text-white/60">+1 (234) 567-890</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-primary" />
                                <span className="text-white/60">hello@neontanning.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-white/40 text-sm italic">
                        &copy; {new Date().getFullYear()} NEON TANNING. All rights reserved.
                    </p>
                    <p className="text-white/20 text-xs">
                        Designed for Client Presentation Only
                    </p>
                </div>
            </div>
        </footer>
    );
}
