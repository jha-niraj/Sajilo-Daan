
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { addToWaitingList, getWaitingListCount } from "@/actions/waitinglist.action";
import { toast } from "sonner";

const Hero = () => {
    const [showNotifyModal, setShowNotifyModal] = useState(false);
    const [email, setEmail] = useState("");
    const [whatsapp, setWhatsapp] = useState("");
    const [role, setRole] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [animatedCount, setAnimatedCount] = useState(0);

    // Fetch waiting list count on component mount
    useEffect(() => {
        const fetchCount = async () => {
            const result = await getWaitingListCount();
            if (result.success) {
                // Animate counter from 0 to actual count
                animateCounter(result.count);
            }
        };
        fetchCount();
    }, []);

    const animateCounter = (targetCount: number) => {
        const duration = 2000; // 2 seconds
        const steps = 60; // 60 steps for smooth animation
        const increment = targetCount / steps;
        const stepDuration = duration / steps;

        let currentStep = 0;
        const timer = setInterval(() => {
            currentStep++;
            const newCount = Math.min(Math.floor(increment * currentStep), targetCount);
            setAnimatedCount(newCount);
            
            if (currentStep >= steps) {
                clearInterval(timer);
                setAnimatedCount(targetCount);
            }
        }, stepDuration);
    };

    const handleNotifySubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const result = await addToWaitingList({
                email,
                role: role as "FUNDRAISER" | "DONOR" | "BOTH",
                whatsapp: whatsapp || undefined
            });

            if (result.success) {
                toast.success(result.message || "Successfully added to waiting list!");
                setShowNotifyModal(false);
                setEmail("");
                setWhatsapp("");
                setRole("");
                // Update the count
                const countResult = await getWaitingListCount();
                if (countResult.success) {
                    animateCounter(countResult.count);
                }
            } else {
                toast.error(result.error || "Failed to add to waiting list");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* Background with Nepal-inspired gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-primary/5"></div>

                {/* Content Container */}
                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left Column - Text & CTAs */}
                        <div className="text-center lg:text-left">
                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-foreground leading-tight">
                                Help Nepal,{' '}
                                <span className="text-primary">One Real Story</span>{' '}
                                at a Time
                            </h1>

                            <h2 className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
                                A Nepal-first crowdfunding platform that connects Nepali fundraisers with donors at home and abroad — verified, transparent, and community-driven.
                            </h2>

                            {/* Animated Counter */}
                            <div className="mb-8 p-4 bg-primary/5 rounded-2xl border border-primary/20">
                                <div className="text-center">
                                    <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                                        {animatedCount.toLocaleString()}+
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        People have already joined our waiting list
                                    </p>
                                </div>
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6">
                                <Button
                                    onClick={() => setShowNotifyModal(true)}
                                    className="text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                                >
                                    Notify me when we launch →
                                </Button>
                                <Button
                                    variant="outline"
                                    className="text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4 rounded-full border-2 hover:bg-primary/5"
                                >
                                    Start a fundraiser (Pre-register)
                                </Button>
                            </div>

                            {/* Microcopy */}
                            <p className="text-sm text-muted-foreground max-w-lg mx-auto lg:mx-0">
                                We charge a small 5% platform fee on successful fundraisers to cover payment gateway costs, verification, and platform upkeep. Donors can optionally add a tip to support our operations.{" "}
                                <span className="text-primary cursor-pointer hover:underline">Learn more →</span>
                            </p>
                        </div>

                        {/* Right Column - Hero Image */}
                        <div className="flex justify-center lg:justify-end">
                            <div className="relative w-full max-w-md lg:max-w-lg">
                                <div className="aspect-square rounded-3xl overflow-hidden shadow-elegant">
                                    <Image
                                        src="/lovable-uploads/af412c03-21e4-4856-82ff-d1a975dc84a9.png"
                                        alt="Person receiving community support in Nepal — hero image"
                                        width={500}
                                        height={500}
                                        className="w-full h-full object-cover"
                                        priority
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Trust Bar */}
                    <div className="mt-16 pt-8 border-t border-border">
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
                                        <span className="text-xs font-bold text-primary">eS</span>
                                    </div>
                                    <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
                                        <span className="text-xs font-bold text-primary">Kh</span>
                                    </div>
                                    <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
                                        <span className="text-xs font-bold text-primary">cIPS</span>
                                    </div>
                                    <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
                                        <span className="text-xs font-bold text-primary">$$</span>
                                    </div>
                                </div>
                            </div>
                            <span>Local wallets & banks supported — international donors welcome</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Notify Modal */}
            {showNotifyModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-background rounded-2xl p-6 w-full max-w-md shadow-elegant">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">Get launch updates</h3>
                            <button
                                onClick={() => setShowNotifyModal(false)}
                                className="text-muted-foreground hover:text-foreground"
                            >
                                ✕
                            </button>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4">
                            Enter email or WhatsApp number. We&apos;ll only message you about launch and important updates.
                        </p>
                        <form onSubmit={handleNotifySubmit} className="space-y-4">
                            <Input
                                type="email"
                                placeholder="Your email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <Input
                                type="tel"
                                placeholder="WhatsApp number (optional)"
                                value={whatsapp}
                                onChange={(e) => setWhatsapp(e.target.value)}
                            />
                            <Select value={role} onValueChange={setRole} required>
                                <SelectTrigger>
                                    <SelectValue placeholder="I&apos;m a..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="FUNDRAISER">Fundraiser</SelectItem>
                                    <SelectItem value="DONOR">Donor</SelectItem>
                                    <SelectItem value="BOTH">Both</SelectItem>
                                </SelectContent>
                            </Select>
                            <div className="flex items-start gap-2">
                                <input type="checkbox" id="consent" className="mt-1" required />
                                <label htmlFor="consent" className="text-xs text-muted-foreground">
                                    I agree to receive launch notifications and platform updates
                                </label>
                            </div>
                            <Button type="submit" className="w-full" disabled={isSubmitting}>
                                {isSubmitting ? "Adding to waiting list..." : "Notify me when ready"}
                            </Button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default Hero;