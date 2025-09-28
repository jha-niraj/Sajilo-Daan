import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const StoriesSection = () => {
    const socialPosts = [
        {
            id: 1,
            type: "success_story",
            image: "/lovable-uploads/22d31f51-c174-40a7-bd95-00e4ad00eaf3.png",
            caption: "Ramesh's surgery was successful! 🙏 See how your donations helped save a life."
        },
        {
            id: 2,
            type: "urgent_request",
            image: "/lovable-uploads/5663820f-6c97-4492-9210-9eaa1a8dc415.png",
            caption: "URGENT: Sita needs just NPR 35,000 more for her daughter's education fees 📚"
        },
        {
            id: 3,
            type: "impact_report",
            image: "/lovable-uploads/dc13e94f-beeb-4671-8a22-0968498cdb4c.png",
            caption: "Bajura village rebuild update: 15 homes completed, 20 more in progress 🏠"
        }
    ];

    return (
        <section className="w-full py-16 sm:py-24 bg-background" id="stories">
            <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                        Stories that move —{" "}
                        <span className="text-primary">follow our impact on Instagram</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                        Every campaign has a story. We turn them into short reels, updates and proof-of-use posts so donors can see outcomes. Follow our Instagram for daily stories, urgent requests and impact reports.
                    </p>
                </div>

                {/* Instagram Preview Posts */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {socialPosts.map((post) => (
                        <div key={post.id} className="bg-card border border-border rounded-2xl overflow-hidden shadow-elegant hover:shadow-elegant-hover transition-all duration-300 group">
                            {/* Instagram Post Header */}
                            <div className="p-4 border-b border-border">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                                        <span className="text-xs font-bold text-white">NG</span>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground text-sm">nepaligiving</p>
                                        <p className="text-xs text-muted-foreground">Nepal</p>
                                    </div>
                                </div>
                            </div>

                            {/* Post Image */}
                            <div className="aspect-square overflow-hidden">
                                <Image
                                    src={post.image}
                                    alt={`Instagram preview thumbnail — ${post.type}`}
                                    width={300}
                                    height={300}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>

                            {/* Post Content */}
                            <div className="p-4">
                                <div className="flex items-center gap-4 mb-3">
                                    <div className="flex gap-3">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M20.84 4.61C19.32 3.36 17.42 2.64 15.44 2.64C13.46 2.64 11.56 3.36 10.04 4.61L12 7.27L13.96 4.61C15.48 3.36 17.38 2.64 19.36 2.64C21.34 2.64 23.24 3.36 24.76 4.61" stroke="currentColor" strokeWidth="1.5" className="text-foreground hover:text-primary cursor-pointer" />
                                        </svg>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="1.5" className="text-foreground hover:text-primary cursor-pointer" />
                                        </svg>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M4 12V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V12M16 6L12 2L8 6M12 2V15" stroke="currentColor" strokeWidth="1.5" className="text-foreground hover:text-primary cursor-pointer" />
                                        </svg>
                                    </div>
                                </div>
                                <p className="text-sm text-foreground">
                                    <span className="font-semibold">nepaligiving</span> {post.caption}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="text-center">
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
                        <Button className="rounded-full px-8 flex items-center gap-2">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="2" />
                                <path d="M16 11.37C16.05 11.13 16.05 10.87 16 10.63L15.37 7.63C15.32 7.39 15.1 7.23 14.87 7.23H9.13C8.9 7.23 8.68 7.39 8.63 7.63L8 10.63C7.95 10.87 7.95 11.13 8 11.37L8.63 14.37C8.68 14.61 8.9 14.77 9.13 14.77H14.87C15.1 14.77 15.32 14.61 15.37 14.37L16 11.37Z" stroke="currentColor" strokeWidth="2" />
                                <circle cx="12" cy="11" r="1.5" stroke="currentColor" strokeWidth="2" />
                            </svg>
                            Follow us on Instagram
                        </Button>
                        <Button variant="outline" className="rounded-full px-8">
                            Submit campaign assets
                        </Button>
                    </div>

                    <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
                        We&apos;ll also repurpose your campaign media for social if you opt in — tick the checkbox during campaign creation to help spread your story further.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default StoriesSection;