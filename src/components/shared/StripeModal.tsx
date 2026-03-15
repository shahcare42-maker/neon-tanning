"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CreditCard, Lock } from "lucide-react";

interface StripeModalProps {
    isOpen: boolean;
    onClose: () => void;
    amount: string;
    productName: string;
}

export default function StripeModal({ isOpen, onClose, amount, productName }: StripeModalProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="bg-white dark:bg-neutral-900 w-full max-w-md rounded-[2rem] overflow-hidden shadow-2xl"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-border flex justify-between items-center bg-neutral-50 dark:bg-neutral-800/50">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                                    <CreditCard className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-indigo-600 font-bold text-xl tracking-tight">Stripe</span>
                                <span className="text-[10px] bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Demo Mode</span>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-8 space-y-8">
                            <div className="flex justify-between items-end">
                                <div>
                                    <p className="text-xs font-bold text-foreground/40 uppercase tracking-widest mb-1">Paying for</p>
                                    <p className="text-xl font-bold">{productName}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-bold text-foreground/40 uppercase tracking-widest mb-1">Total</p>
                                    <p className="text-3xl font-bold text-indigo-600">{amount}</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-foreground/40 uppercase tracking-widest ml-1">Card Information</label>
                                    <div className="p-4 bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 flex items-center justify-between">
                                        <span className="text-foreground/40 tracking-[0.2em] font-medium">4242 4242 4242 4242</span>
                                        <div className="flex gap-2">
                                            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4 opacity-50" alt="Visa" />
                                            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-4 opacity-50" alt="Mastercard" />
                                        </div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 text-foreground/40 font-medium text-sm">MM / YY</div>
                                    <div className="p-4 bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 text-foreground/40 font-medium text-sm">CVC</div>
                                </div>
                                <div className="p-4 bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 text-foreground/40 font-medium text-sm">
                                    Cardholder Name
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-foreground/40 justify-center">
                                <Lock className="w-3 h-3" />
                                <span>Secured by Stripe SSL Encryption</span>
                            </div>

                            <button
                                onClick={() => {
                                    alert("This is a visual demo. Integration is ready for keys!");
                                    onClose();
                                }}
                                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/20 active:scale-[0.98]"
                            >
                                Pay {amount}
                            </button>

                            <p className="text-[10px] text-center text-foreground/30 leading-relaxed px-4">
                                By confirming your payment, you allow NEON TANNING to charge your card for this future payment in accordance with their terms.
                            </p>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
