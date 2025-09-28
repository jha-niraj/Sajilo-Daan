import React from "react";

const TrustSection = () => {
    const verificationSteps = [
        { step: "Identity check", description: "Government ID and linked mobile number verification" },
        { step: "Need verification", description: "Supporting evidence for campaigns above set thresholds" },
        { step: "Beneficiary confirmation", description: "Photo, phone and community contact checks" },
        { step: "Disbursement proof", description: "Bank/QR receipts and purchase photos stored publicly" }
    ];

    return (
        <section className="w-full py-16 sm:py-24 bg-muted/30" id="trust">
            <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Column - Text Content */}
                    <div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                            We vet every fundraiser —{" "}
                            <span className="text-primary">here&apos;s how</span>
                        </h2>

                        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                            Trust is the foundation. Every campaign goes through a verification workflow:
                        </p>

                        <div className="space-y-6">
                            {verificationSteps.map((item, index) => (
                                <div key={index} className="flex gap-4">
                                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                        <span className="text-sm font-bold text-primary-foreground">{index + 1}</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground mb-1">{item.step}</h3>
                                        <p className="text-sm text-muted-foreground">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 p-4 bg-card border border-border rounded-xl">
                            <p className="text-sm text-muted-foreground">
                                <strong className="text-foreground">Security note:</strong> We use encrypted storage, secure webhooks for payments, and industry-standard controls to protect donor and beneficiary data.
                            </p>
                        </div>
                    </div>

                    {/* Right Column - Process Diagram */}
                    <div className="lg:pl-8">
                        <div className="bg-card border border-border rounded-3xl p-8 shadow-elegant">
                            <h3 className="text-xl font-semibold text-foreground mb-6 text-center">Verification Flow</h3>
                            <div className="space-y-4">
                                {['Apply', 'KYC Check', 'Document Verify', 'Publish Campaign', 'Disburse & Receipt'].map((step, index) => (
                                    <div key={index} className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                                            <span className="text-sm font-bold text-primary">{index + 1}</span>
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-medium text-foreground">{step}</p>
                                        </div>
                                        {index < 4 && (
                                            <div className="w-6 flex justify-center">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary" />
                                                </svg>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TrustSection;