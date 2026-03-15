"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Plus, CreditCard } from "lucide-react";
import StripeModal from "../shared/StripeModal";

const products = [
    {
        id: 1,
        name: "Dark Bronzer Lotion",
        price: "£14.99",
        image: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?q=80&w=2000&auto=format&fit=crop",
        desc: "Advanced accelerating formula for deep results."
    },
    {
        id: 2,
        name: "Hydrating Tan Extender",
        price: "£12.50",
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=2000&auto=format&fit=crop",
        desc: "Lock in your glow with moisture-rich vitamins."
    },
    {
        id: 3,
        name: "Golden Shimmer Oil",
        price: "£18.00",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=2000&auto=format&fit=crop",
        desc: "Elegant shimmer for a radiant evening finish."
    },
    {
        id: 4,
        name: "Aloe Vera After-Tan",
        price: "£9.99",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=2000&auto=format&fit=crop",
        desc: "Soothing care for post-tanning skin recovery."
    },
    {
        id: 5,
        name: "Self-Tan Mousse",
        price: "£16.50",
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=2000&auto=format&fit=crop",
        desc: "Easy-to-apply foam for at-home maintenance."
    },
    {
        id: 6,
        name: "Skin Prep Scrub",
        price: "£11.00",
        image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=2000&auto=format&fit=crop",
        desc: "Exfoliating pre-tan treatment for even results."
    },
    {
        id: 7,
        name: "Pro Tan Bare Dark Bronzer",
        price: "£35.00",
        image: "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=2000&auto=format&fit=crop",
        desc: "Vegan, pH balanced formula with collagen boosting squalane."
    },
    {
        id: 8,
        name: "Super Tan Ruby Red",
        price: "£45.00",
        image: "https://images.unsplash.com/photo-1571781526291-c477eb311dc6?q=80&w=2000&auto=format&fit=crop",
        desc: "Smoldering dark red tingle bronzer with advanced firming concentrate."
    }
];

export default function Products() {
    const [selectedProduct, setSelectedProduct] = useState<any>(null);
    const [showStripe, setShowStripe] = useState(false);

    const handleCheckout = (product: any) => {
        setSelectedProduct(product);
        setShowStripe(true);
    };

    return (
        <section id="products" className="py-24 bg-neutral-50 dark:bg-black/20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4 text-left">Shop Our Range</h2>
                        <h3 className="text-4xl md:text-5xl font-bold">Luxury Tanning Products</h3>
                    </div>
                    <p className="text-foreground/60 max-w-sm text-right">
                        Enhance and prolong your tan with our curated collection of professional skin care.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            viewport={{ once: true }}
                            className="group"
                        >
                            <div className="relative aspect-square rounded-3xl overflow-hidden mb-6 luxury-shadow">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                    <button className="bg-primary text-black p-4 rounded-full transition-all hover:scale-110 luxury-shadow">
                                        <Plus className="w-6 h-6" />
                                    </button>
                                    <button
                                        onClick={() => handleCheckout(product)}
                                        className="bg-white text-black p-4 rounded-full transition-all hover:scale-110 luxury-shadow"
                                    >
                                        <CreditCard className="w-6 h-6" />
                                    </button>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <div className="flex justify-between items-center text-left">
                                    <h4 className="text-xl font-bold hover:text-primary transition-colors cursor-pointer">{product.name}</h4>
                                    <span className="text-primary font-bold">{product.price}</span>
                                </div>
                                <p className="text-foreground/60 text-sm italic text-left">{product.desc}</p>
                                <div className="pt-4 flex items-center justify-between">
                                    <button className="flex items-center gap-2 text-sm font-bold border-b-2 border-primary/20 hover:border-primary transition-all pb-1 group/btn">
                                        <ShoppingCart className="w-4 h-4" />
                                        Add to Cart
                                    </button>
                                    <button
                                        onClick={() => handleCheckout(product)}
                                        className="text-xs font-bold bg-indigo-600/10 text-indigo-600 hover:bg-indigo-600 hover:text-white px-3 py-1 rounded-full transition-all"
                                    >
                                        Stripe Checkout
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <StripeModal
                isOpen={showStripe}
                onClose={() => setShowStripe(false)}
                amount={selectedProduct?.price || ""}
                productName={selectedProduct?.name || ""}
            />
        </section>
    );
}
