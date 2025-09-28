'use server'

import { prisma } from "@/lib/prisma";
import { z } from "zod";

const waitingListSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
    role: z.enum(["FUNDRAISER", "DONOR", "BOTH"]),
    whatsapp: z.string().optional()
});

export type WaitingListInput = z.infer<typeof waitingListSchema>;

export async function addToWaitingList(data: WaitingListInput) {
    try {
        const validatedData = waitingListSchema.parse(data);

        // Check if email already exists
        const existingEntry = await prisma.waitingList.findUnique({
            where: { email: validatedData.email }
        });

        if (existingEntry) {
            return { 
                success: false, 
                error: "This email is already registered for our waiting list" 
            };
        }

        // Create new waiting list entry
        const waitingListEntry = await prisma.waitingList.create({
            data: {
                email: validatedData.email,
                role: validatedData.role,
                whatsapp: validatedData.whatsapp || null
            }
        });

        return { 
            success: true, 
            data: waitingListEntry,
            message: "Successfully added to waiting list! We'll notify you when we launch."
        };
    } catch (error) {
        console.error("Error adding to waiting list:", error);

        if (error instanceof z.ZodError) {
            return { 
                success: false, 
                error: error.issues[0].message 
            };
        }

        return { 
            success: false, 
            error: "Failed to add to waiting list. Please try again." 
        };
    }
}

export async function getWaitingListCount() {
    try {
        const count = await prisma.waitingList.count();
        return { success: true, count };
    } catch (error) {
        console.error("Error getting waiting list count:", error);
        return { success: false, count: 0 };
    }
}

export async function getAllWaitingListEntries() {
    try {
        const entries = await prisma.waitingList.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return { success: true, data: entries };
    } catch (error) {
        console.error("Error getting waiting list entries:", error);
        return { success: false, data: [], error: "Failed to fetch waiting list entries" };
    }
}

export async function deleteWaitingListEntry(id: string) {
    try {
        await prisma.waitingList.delete({
            where: { id }
        });
        return { success: true, message: "Entry deleted successfully" };
    } catch (error) {
        console.error("Error deleting waiting list entry:", error);
        return { success: false, error: "Failed to delete entry" };
    }
}
