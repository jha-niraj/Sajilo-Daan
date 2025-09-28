import React from "react";

const FeesSection = () => {
    return (
        <section className="w-full py-16 sm:py-24 bg-background" id="fees">
            <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                        Transparent Fees —{" "}
                        <span className="text-primary">We charge 5% only</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                        To keep the platform running — payment gateways, verification work, and secure payouts — we charge a platform fee of 5% on the total amount raised for successful fundraisers. This is kept clear for every donor on the checkout page. Donors may optionally add a tip to support platform operations.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Fee Breakdown */}
                    <div className="bg-card border border-border rounded-2xl p-8 shadow-elegant">
                        <h3 className="text-xl font-semibold text-foreground mb-6">Fee Breakdown Example</h3>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between items-center py-3 border-b border-border">
                                <span className="text-foreground">Total donation:</span>
                                <span className="font-semibold text-foreground">NPR 10,000</span>
                            </div>
                            <div className="flex justify-between items-center py-3 border-b border-border">
                                <span className="text-muted-foreground">Payment gateway fees (approx):</span>
                                <span className="text-muted-foreground">NPR 250</span>
                            </div>
                            <div className="flex justify-between items-center py-3 border-b border-border">
                                <span className="text-muted-foreground">Platform fee (5%):</span>
                                <span className="text-muted-foreground">NPR 500</span>
                            </div>
                            <div className="flex justify-between items-center py-4 bg-primary/5 px-4 rounded-lg">
                                <span className="font-semibold text-foreground">Amount to beneficiary:</span>
                                <span className="font-bold text-primary text-lg">NPR 9,250</span>
                            </div>
                        </div>

                        <div className="text-xs text-muted-foreground">
                            * Gateway fees vary by payment method and are charged by payment providers
                        </div>
                    </div>

                    {/* FAQ */}
                    <div>
                        <h3 className="text-xl font-semibold text-foreground mb-6">Frequently Asked Questions</h3>

                        <div className="space-y-6">
                            <div>
                                <h4 className="font-semibold text-foreground mb-2">Why 5%?</h4>
                                <p className="text-muted-foreground text-sm">
                                    To cover gateway costs, verification manpower and secure infrastructure. We aim to keep this as low as possible.
                                </p>
                            </div>

                            <div>
                                <h4 className="font-semibold text-foreground mb-2">Are there any other fees?</h4>
                                <p className="text-muted-foreground text-sm">
                                    Gateway fees (charged by payment providers) may apply; we show both gateway and platform fees at checkout.
                                </p>
                            </div>

                            <div>
                                <h4 className="font-semibold text-foreground mb-2">What about refunds?</h4>
                                <p className="text-muted-foreground text-sm">
                                    Refund policy is published and depends on payout status —{" "}
                                    <span className="text-primary cursor-pointer hover:underline">see full policy →</span>
                                </p>
                            </div>

                            <div>
                                <h4 className="font-semibold text-foreground mb-2">When are fees collected?</h4>
                                <p className="text-muted-foreground text-sm">
                                    Platform fees are only collected when campaigns successfully reach their payout thresholds. No fees for unsuccessful campaigns.
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 p-4 bg-muted/50 rounded-xl">
                            <p className="text-sm text-muted-foreground">
                                <strong className="text-foreground">Transparency commitment:</strong> All fees are clearly displayed before donation completion. No hidden charges, ever.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeesSection;