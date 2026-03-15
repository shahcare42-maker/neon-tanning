"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, User, Bot, Sparkles } from "lucide-react";

type Message = {
    id: number;
    type: "user" | "bot";
    text: string;
};

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            type: "bot",
            text: "Hello! Welcome to NEON TANNING. I'm your virtual assistant. How can I help you today?",
        },
    ]);
    const [inputValue, setInputValue] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (text: string = inputValue) => {
        if (!text.trim()) return;

        const newUserMessage: Message = {
            id: messages.length + 1,
            type: "user",
            text,
        };

        setMessages((prev) => [...prev, newUserMessage]);
        setInputValue("");

        // Simulate bot thinking
        setTimeout(() => {
            const lowerText = text.toLowerCase();
            let botResponse = "";

            if (lowerText.includes("service") || lowerText.includes("offer")) {
                botResponse = "We offer Luxury Spray Tanning, Sunbed Sessions, and Tanning Packages. Which one would you like to know more about?";
            } else if (lowerText.includes("price") || lowerText.includes("cost")) {
                botResponse = "Our prices range from £15.00 for a sunbed session to £85.00 for our elite packages. You can find detailed prices in our Services section.";
            } else if (lowerText.includes("book") || lowerText.includes("appointment")) {
                botResponse = "I can help with that! Just scroll down to our booking section or give us your name and preferred date here.";
            } else if (lowerText.includes("product")) {
                botResponse = "We sell top-tier lotions, extenders, and oils to help you maintain your glow. Check out the Products section!";
            } else if (lowerText.includes("contact") || lowerText.includes("phone")) {
                botResponse = "You can reach us at +1 (234) 567-890 or via email at hello@neontanning.com.";
            } else {
                botResponse = "I'm here to help you achieve the perfect tan! You can ask about our services, prices, or how to book an appointment.";
            }

            setMessages((prev) => [
                ...prev,
                { id: prev.length + 1, type: "bot", text: botResponse },
            ]);
        }, 1000);
    };

    const quickButtons = [
        "What services do you offer?",
        "What are your prices?",
        "How do I book?",
        "Contact info",
    ];

    return (
        <>
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 w-16 h-16 bg-primary text-black rounded-full shadow-2xl z-[90] flex items-center justify-center hover:scale-110 transition-transform luxury-shadow animate-bounce"
            >
                <MessageCircle className="w-8 h-8" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-black border-2 border-primary rounded-full" />
            </button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.8 }}
                        className="fixed bottom-24 right-6 w-[350px] sm:w-[400px] h-[500px] bg-white dark:bg-neutral-900 rounded-[2rem] shadow-2xl z-[100] border border-border overflow-hidden flex flex-col"
                    >
                        {/* Header */}
                        <div className="bg-primary p-6 text-black flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                                    <Sparkles className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold leading-tight">Neon Assistant</h4>
                                    <p className="text-[10px] uppercase tracking-widest font-bold text-black/40">Always Active</p>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-2 rounded-full transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                                >
                                    <div className={`flex gap-3 max-w-[80%] ${msg.type === "user" ? "flex-row-reverse" : ""}`}>
                                        <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${msg.type === "user" ? "bg-primary/20 text-primary" : "bg-neutral-100 dark:bg-neutral-800 text-foreground/40"}`}>
                                            {msg.type === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                                        </div>
                                        <div className={`p-4 rounded-[1.5rem] text-sm ${msg.type === "user"
                                                ? "bg-primary text-black font-medium rounded-tr-none"
                                                : "bg-neutral-100 dark:bg-neutral-800 text-foreground rounded-tl-none"
                                            }`}>
                                            {msg.text}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Quick Actions */}
                        {messages.length < 5 && (
                            <div className="px-6 py-2 overflow-x-auto whitespace-nowrap scrollbar-hide flex gap-2">
                                {quickButtons.map((btn) => (
                                    <button
                                        key={btn}
                                        onClick={() => handleSend(btn)}
                                        className="px-4 py-2 bg-neutral-100 dark:bg-neutral-800 hover:bg-primary/20 hover:text-primary rounded-full text-xs font-bold transition-all border border-border/50"
                                    >
                                        {btn}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Input Area */}
                        <form
                            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                            className="p-6 bg-neutral-50 dark:bg-neutral-900 border-t border-border"
                        >
                            <div className="relative">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder="Type your message..."
                                    className="w-full bg-white dark:bg-neutral-800 border border-border rounded-full pl-6 pr-14 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-inner"
                                />
                                <button
                                    type="submit"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-primary text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
