'use server'

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { z } from "zod";
import { redirect } from "next/navigation";

const onboardingSchema = z.object({
	userRole: z.enum(["SUBMITTER", "VALIDATOR", "BOTH"]),
	categories: z.array(z.string()).min(1, "Please select at least one category"),
	customCategory: z.string().optional(),
});

export type OnboardingInput = z.infer<typeof onboardingSchema>;

export async function completeOnboarding(data: OnboardingInput) {
	try {
		const session = await auth();

		if (!session?.user?.id) {
			return { success: false, error: "Not authenticated" };
		}

		const validatedData = onboardingSchema.parse(data);
		const { userRole, categories: inputCategories, customCategory } = validatedData;

		// Update user with onboarding data
		const user = await prisma.user.update({
			where: { id: session.user.id },
			data: {
				// userRole: validatedData.userRole, // Commented out as userRole doesn't exist in schema
				// onboardingCompleted: true, // Commented out as onboardingCompleted doesn't exist in schema
				// updatedAt: new Date(), // Commented out as updatedAt doesn't exist in schema
			}
		});

		return { success: true };
	} catch (error) {
		console.error("Error completing onboarding:", error);

		if (error instanceof z.ZodError) {
			return { success: false, error: error.issues[0].message };
		}

		return { success: false, error: "Failed to complete onboarding" };
	}
}

export async function checkOnboardingStatus() {
	try {
		const session = await auth();

		if (!session?.user?.id) {
			return { needsOnboarding: true };
		}

		const user = await prisma.user.findUnique({
			where: { id: session.user.id },
			select: {
				id: true,
				email: true,
				name: true,
			}
		});

		if (!user) {
			return { needsOnboarding: true };
		}

		// For now, always return needsOnboarding: false since we don't have onboarding fields
		return {
			needsOnboarding: false,
			userRole: "USER" // Default role
		};
	} catch (error) {
		console.error("Error checking onboarding status:", error);
		return { needsOnboarding: true };
	}
}

export async function redirectAfterOnboarding(userRole: string) {
	switch (userRole) {
		case 'VALIDATOR':
			redirect('/validatehub');
		case 'SUBMITTER':
			redirect('/dashboard?createPost=true');
		case 'BOTH':
			redirect('/dashboard');
		default:
			redirect('/dashboard');
	}
}

// Seed default categories if they don't exist - commented out as category model doesn't exist
// export async function seedDefaultCategories() {
// 	const DEFAULT_CATEGORIES = [
// 		{ name: "Technology", icon: "💻", description: "Software, Hardware, AI, Web Development" },
// 		{ name: "Business", icon: "🏢", description: "Startups, Business Models, Marketing" },
// 		{ name: "Assignments", icon: "📚", description: "Academic Projects, Research, Studies" },
// 		{ name: "Social Impact", icon: "❤️", description: "Non-profit, Community, Sustainability" },
// 		{ name: "Creative", icon: "🎨", description: "Design, Art, Content, Media" },
// 	]

// 	try {
// 		const existingCategories = await prisma.category.findMany()
		
// 		if (existingCategories.length === 0) {
// 			await prisma.category.createMany({
// 				data: DEFAULT_CATEGORIES.map(category => ({
// 					name: category.name,
// 					description: category.description,
// 					icon: category.icon,
// 					isActive: true
// 				})),
// 				skipDuplicates: true
// 			})
// 			console.log("Default categories seeded")
// 		}
		
// 		return await prisma.category.findMany({
// 			where: { isActive: true },
// 			orderBy: { name: 'asc' }
// 		})
// 	} catch (error) {
// 		console.error("Error seeding categories:", error);
// 		throw error;
// 	}
// }