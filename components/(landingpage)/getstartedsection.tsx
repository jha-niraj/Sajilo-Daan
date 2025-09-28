import React, { useState } from "react";
import { Button } from "@/components/ui/button";

const GetStartedSection = () => {
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission - will need Supabase for actual functionality
        console.log("Newsletter signup:", { email, role });
        setEmail("");
        setRole("");
    };

    return (
        <section className="w-full py-16 sm:py-24 bg-muted/30" id="get-started">
            <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                        Get started —{" "}
                        <span className="text-primary">for fundraisers and donors</span>
                    </h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 mb-12">
                    {/* For Fundraisers */}
                    <div className="bg-card border border-border rounded-2xl p-8 text-center hover:shadow-elegant transition-all duration-300">
                        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" fill="currentColor" className="text-primary" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-foreground mb-4">Create your campaign (Pre-register)</h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                            Ready to raise? Pre-register now — upload your ID and basic documents. Our team will help you through verification and campaigning tips.
                        </p>
                        <Button className="w-full rounded-full">
                            Pre-register your fundraiser
                        </Button>
                    </div>

                    {/* For Donors */}
                    <div className="bg-card border border-border rounded-2xl p-8 text-center hover:shadow-elegant transition-all duration-300">
                        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20.84 4.61C19.32 3.36 17.42 2.64 15.44 2.64C13.46 2.64 11.56 3.36 10.04 4.61L12 6.96L13.96 4.61C15.48 3.36 17.38 2.64 19.36 2.64C21.34 2.64 23.24 3.36 24.76 4.61C26.28 5.86 27.2 7.62 27.2 9.5S26.28 13.14 24.76 14.39L12 25.78L-0.76 14.39C-2.28 13.14 -3.2 11.38 -3.2 9.5S-2.28 5.86 -0.76 4.61C0.76 3.36 2.66 2.64 4.64 2.64C6.62 2.64 8.52 3.36 10.04 4.61L12 6.96Z" stroke="currentColor" strokeWidth="2" fill="currentColor" className="text-primary" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-foreground mb-4">Donate in minutes</h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                            Choose a verified campaign, pick a payment option (eSewa/Khalti/Bank/Stripe), and instantly get a receipt. You can donate anonymously or create a donor profile.
                        </p>
                        <Button variant="outline" className="w-full rounded-full">
                            Browse campaigns
                        </Button>
                    </div>
                </div>

                {/* Newsletter Signup */}
                <div className="bg-card border border-border rounded-2xl p-8 max-w-2xl mx-auto">
                    <div className="text-center mb-6">
                        <h3 className="text-xl font-semibold text-foreground mb-2">Stay updated on our launch</h3>
                        <p className="text-muted-foreground">
                            Get notified when we go live and receive updates on featured campaigns
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                            <input
                                type="email"
                                placeholder="Your email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-background"
                                required
                            />
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-background"
                                required
                            >
                                <option value="">I&apos;m a...</option>
                                <option value="fundraiser">Fundraiser</option>
                                <option value="donor">Donor</option>
                                <option value="both">Both</option>
                            </select>
                        </div>
                        <Button type="submit" className="w-full rounded-full">
                            Subscribe for launch updates
                        </Button>
                    </form>
                </div>

                {/* Illustration */}
                <div className="text-center mt-12">
                    <div className="inline-flex items-center gap-4 opacity-60">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-xs font-bold text-primary">FUNDRAISER</span>
                        </div>
                        <svg width="40" height="20" viewBox="0 0 40 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2 10H38M38 10L30 2M38 10L30 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary" />
                        </svg>
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-xs font-bold text-primary">DONOR</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GetStartedSection;