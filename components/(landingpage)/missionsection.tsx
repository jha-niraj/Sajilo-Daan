import React from "react";

const MissionSection = () => {
    return (
        <section className="w-full py-16 sm:py-24 bg-background" id="mission">
            <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                        Born for Nepal —{" "}
                        <span className="text-primary">Built for Trust</span>
                    </h2>

                    <p className="text-lg sm:text-xl text-muted-foreground mb-12 leading-relaxed max-w-3xl mx-auto">
                        Too many Nepali fundraisers go unheard or lose credibility because of payment friction and lack of verification. We&apos;re changing that. Our platform is dedicated to Nepali people and causes — individuals, families, grassroots NGOs, and community projects — so donors know their contribution reaches the right place, quickly and transparently.
                    </p>

                    {/* Features Grid */}
                    <div className="grid md:grid-cols-3 gap-8 mt-16">
                        <div className="feature-card bg-card border border-border hover:shadow-elegant">
                            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M21 8V16C21 18.7614 18.7614 21 16 21H8C5.23858 21 3 18.7614 3 16V8C3 5.23858 5.23858 3 8 3H16C18.7614 3 21 5.23858 21 8Z" stroke="currentColor" strokeWidth="2" className="text-primary" />
                                    <path d="M7 12L10 15L17 8" stroke="currentColor" strokeWidth="2" className="text-primary" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-foreground">Local-first payments</h3>
                            <p className="text-muted-foreground">eSewa, Khalti and bank transfers for Nepali donors.</p>
                        </div>

                        <div className="feature-card bg-card border border-border hover:shadow-elegant">
                            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" className="text-primary" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-foreground">Verified fundraisers</h3>
                            <p className="text-muted-foreground">KYC and document checks before payouts.</p>
                        </div>

                        <div className="feature-card bg-card border border-border hover:shadow-elegant">
                            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9 17H7C6.46957 17 5.96086 16.7893 5.58579 16.4142C5.21071 16.0391 5 15.5304 5 15V5C5 4.46957 5.21071 3.96086 5.58579 3.58579C5.96086 3.21071 6.46957 3 7 3H17C17.5304 3 18.0391 3.21071 18.4142 3.58579C18.7893 3.96086 19 4.46957 19 5V15C19 15.5304 18.7893 16.0391 18.4142 16.4142C18.0391 16.7893 17.5304 17 17 17H15" stroke="currentColor" strokeWidth="2" className="text-primary" />
                                    <path d="M12 17V21M9 21H15" stroke="currentColor" strokeWidth="2" className="text-primary" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-foreground">Transparent impact</h3>
                            <p className="text-muted-foreground">Receipts, disbursement records and public updates.</p>
                        </div>
                    </div>

                    {/* Supporting Images */}
                    <div className="flex justify-center items-center gap-8 mt-12 opacity-60">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <span className="text-xs font-bold text-primary">WALLET</span>
                        </div>
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <span className="text-xs font-bold text-primary">ID</span>
                        </div>
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <span className="text-xs font-bold text-primary">RECEIPT</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MissionSection;