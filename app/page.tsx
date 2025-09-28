"use client";

import FeaturedCampaigns from "@/components/(landingpage)/featuredcampaigns";
import FeesSection from "@/components/(landingpage)/feessection";
import GetStartedSection from "@/components/(landingpage)/getstartedsection";
import Hero from "@/components/(landingpage)/herosection";
import HowItWorksSection from "@/components/(landingpage)/howitworks";
import MissionSection from "@/components/(landingpage)/missionsection";
import StoriesSection from "@/components/(landingpage)/storiessection";
import TrustSection from "@/components/(landingpage)/trustsection";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { useEffect } from "react";

export default function App() {
	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add("animate-fade-in");
						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.1 }
		);

		const elements = document.querySelectorAll(".animate-on-scroll");
		elements.forEach((el) => observer.observe(el));

		return () => {
			elements.forEach((el) => observer.unobserve(el));
		};
	}, []);

	useEffect(() => {
		// This helps ensure smooth scrolling for the anchor links
		document.querySelectorAll('a[href^="#"]').forEach(anchor => {
			anchor.addEventListener('click', function (e: Event) {
				e.preventDefault();

				const targetId = (e.target as HTMLAnchorElement).getAttribute('href')?.substring(1);
				if (!targetId) return;

				const targetElement = document.getElementById(targetId);
				if (!targetElement) return;

				// Increased offset to account for mobile nav
				const offset = window.innerWidth < 768 ? 100 : 80;

				window.scrollTo({
					top: targetElement.offsetTop - offset,
					behavior: 'smooth'
				});
			});
		});
	}, []);
	return (
		<div className="min-h-screen">
			<Navbar />
			<main className="space-y-4 sm:space-y-8">
				<Hero />
				<MissionSection />
				<HowItWorksSection />
				<FeaturedCampaigns />
				<TrustSection />
				<FeesSection />
				<GetStartedSection />
				<StoriesSection />
			</main>
			<Footer />
		</div>
	);
}