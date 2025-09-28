import React from "react";
import { Button } from "@/components/ui/button";

const HowItWorksSection = () => {
  return (
    <section className="w-full py-16 sm:py-24 bg-muted/30" id="how-it-works">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
            How it Works —{" "}
            <span className="text-primary">Create. Verify. Deliver.</span>
          </h2>
        </div>
        
        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {/* Step 1 */}
          <div className="text-center group">
            <div className="relative mb-6">
              <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                <span className="text-2xl font-bold text-primary-foreground">01</span>
              </div>
              <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-primary to-border transform translate-x-4"></div>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-foreground">Start a campaign in minutes</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Sign up, tell your story, set your goal and upload supporting documents (ID, bills, photos). We provide templates to make your story compelling.
            </p>
            <Button variant="outline" size="sm" className="rounded-full">
              Start pre-registration
            </Button>
          </div>
          
          {/* Step 2 */}
          <div className="text-center group">
            <div className="relative mb-6">
              <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                <span className="text-2xl font-bold text-primary-foreground">02</span>
              </div>
              <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-primary to-border transform translate-x-4"></div>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-foreground">Verified before you raise</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Our verification team reviews documents and confirms beneficiary details. Verified campaigns get trust badges and priority visibility.
            </p>
            <Button variant="ghost" size="sm" className="rounded-full text-primary hover:bg-primary/10">
              View verification checklist →
            </Button>
          </div>
          
          {/* Step 3 */}
          <div className="text-center group">
            <div className="relative mb-6">
              <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                <span className="text-2xl font-bold text-primary-foreground">03</span>
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-foreground">Collect local & global support</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Donors pay via eSewa, Khalti, connectIPS, Razorpay (India) or Stripe (international). After funds arrive, you post transparent updates and receipts.
            </p>
            <Button variant="ghost" size="sm" className="rounded-full text-primary hover:bg-primary/10">
              How payouts work →
            </Button>
          </div>
        </div>
        
        {/* Bottom CTA */}
        <div className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4">
            Ready to get started? Pre-register your fundraiser or browse existing campaigns.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button className="rounded-full">Create Campaign</Button>
            <Button variant="outline" className="rounded-full">Browse Campaigns</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;