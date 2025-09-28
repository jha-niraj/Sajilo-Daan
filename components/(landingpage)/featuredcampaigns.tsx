import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const FeaturedCampaigns = () => {
    const campaigns = [
        {
            id: 1,
            title: "Help Ramesh pay for emergency surgery",
            summary: "25-year-old construction worker needs urgent heart surgery after accident",
            raised: 120000,
            goal: 200000,
            donors: 140,
            image: "/lovable-uploads/22d31f51-c174-40a7-bd95-00e4ad00eaf3.png",
            verified: true
        },
        {
            id: 2,
            title: "Sita's daughter needs school fees",
            summary: "Single mother seeking support for her daughter's medical education",
            raised: 45000,
            goal: 80000,
            donors: 67,
            image: "/lovable-uploads/5663820f-6c97-4492-9210-9eaa1a8dc415.png",
            verified: true
        },
        {
            id: 3,
            title: "Flood relief for Bajura village",
            summary: "Community fundraiser to rebuild homes destroyed by recent floods",
            raised: 180000,
            goal: 300000,
            donors: 203,
            image: "/lovable-uploads/dc13e94f-beeb-4671-8a22-0968498cdb4c.png",
            verified: true
        }
    ];

    const formatAmount = (amount: number) => {
        return `NPR ${amount.toLocaleString()}`;
    };

    const getProgress = (raised: number, goal: number) => {
        return Math.round((raised / goal) * 100);
    };

    return (
        <section className="w-full py-16 sm:py-24 bg-background" id="featured-campaigns">
            <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
                        Featured fundraisers{" "}
                        <span className="text-primary">you can trust</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        These are real campaigns — verified by our team. Click a card to read the story, see documents, and donate directly.
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {['All', 'Urgent', 'Health', 'Education', 'Community'].map((filter) => (
                        <button
                            key={filter}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === 'All'
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Campaigns Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {campaigns.map((campaign) => (
                        <div key={campaign.id} className="bg-card border border-border rounded-2xl overflow-hidden shadow-elegant hover:shadow-elegant-hover transition-all duration-300 group">
                            <div className="relative">
                                <Image
                                    src={campaign.image}
                                    alt={`Campaign thumbnail — ${campaign.title}`}
                                    width={400}
                                    height={192}
                                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                {campaign.verified && (
                                    <div className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded-full">
                                        ✓ Verified
                                    </div>
                                )}
                            </div>

                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
                                    {campaign.title}
                                </h3>
                                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                                    {campaign.summary}
                                </p>

                                {/* Progress */}
                                <div className="mb-4">
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="font-medium text-foreground">
                                            {formatAmount(campaign.raised)} raised
                                        </span>
                                        <span className="text-muted-foreground">
                                            {getProgress(campaign.raised, campaign.goal)}%
                                        </span>
                                    </div>
                                    <div className="w-full bg-muted rounded-full h-2">
                                        <div
                                            className="bg-primary h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${getProgress(campaign.raised, campaign.goal)}%` }}
                                        ></div>
                                    </div>
                                    <div className="flex justify-between text-xs text-muted-foreground mt-2">
                                        <span>{formatAmount(campaign.goal)} goal</span>
                                        <span>{campaign.donors} donors</span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2">
                                    <Button className="flex-1 rounded-full text-sm">
                                        Donate
                                    </Button>
                                    <Button variant="outline" size="sm" className="rounded-full text-sm">
                                        Share
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* See All Link */}
                <div className="text-center">
                    <Button variant="outline" className="rounded-full px-8">
                        See all campaigns →
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default FeaturedCampaigns;