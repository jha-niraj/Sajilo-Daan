
import React from "react";

const Footer = () => {
    return (
        <footer className="w-full bg-background py-16 border-t border-border">
            <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    {/* About */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">About</h4>
                        <p className="text-sm text-muted-foreground mb-4">
                            A Nepal-first crowdfunding platform connecting verified local fundraisers with donors worldwide.
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Contact: <span className="text-primary">hello@nepaligiving.org</span>
                        </p>
                    </div>

                    {/* How it Works */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">How it Works</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><a href="#how-it-works" className="hover:text-primary transition-colors">Create campaign</a></li>
                            <li><a href="#featured-campaigns" className="hover:text-primary transition-colors">Browse campaigns</a></li>
                            <li><a href="#trust" className="hover:text-primary transition-colors">Verification process</a></li>
                            <li><a href="#fees" className="hover:text-primary transition-colors">Fee policy</a></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Support</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><a href="/help" className="hover:text-primary transition-colors">Help Center</a></li>
                            <li><a href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                            <li><a href="/terms" className="hover:text-primary transition-colors">Terms of Service</a></li>
                            <li><a href="/contact" className="hover:text-primary transition-colors">Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Stay Updated</h4>
                        <p className="text-sm text-muted-foreground mb-4">
                            Get notified when we launch
                        </p>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="Enter email"
                                className="flex-1 px-3 py-2 text-sm border border-border rounded-l-lg focus:outline-none focus:ring-1 focus:ring-primary bg-background"
                            />
                            <button className="px-4 py-2 bg-primary text-primary-foreground text-sm rounded-r-lg hover:bg-primary/90 transition-colors">
                                Notify me
                            </button>
                        </div>
                    </div>
                </div>

                {/* Payment Icons */}
                <div className="flex justify-center items-center gap-6 py-6 border-t border-b border-border">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>Supported payments:</span>
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-6 bg-primary/10 rounded flex items-center justify-center">
                                <span className="text-xs font-bold text-primary">eS</span>
                            </div>
                            <div className="w-8 h-6 bg-primary/10 rounded flex items-center justify-center">
                                <span className="text-xs font-bold text-primary">Kh</span>
                            </div>
                            <div className="w-8 h-6 bg-primary/10 rounded flex items-center justify-center">
                                <span className="text-xs font-bold text-primary">cIPS</span>
                            </div>
                            <div className="w-8 h-6 bg-primary/10 rounded flex items-center justify-center">
                                <span className="text-xs font-bold text-primary">RPay</span>
                            </div>
                            <div className="w-8 h-6 bg-primary/10 rounded flex items-center justify-center">
                                <span className="text-xs font-bold text-primary">$$</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="text-center pt-6">
                    <p className="text-sm text-muted-foreground">
                        © 2024 NepaliGiving — Registered in Nepal. Built with ❤️ for Nepal.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;