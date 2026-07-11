"use server";

import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { z } from "zod";

import { createWorkoutForUser } from "@/data/workouts";

const createWorkoutSchema = z.object({
  name: z.string().trim().min(1).nullable(),
});

export async function createWorkout(name: string | null) {
  const { name: validName } = createWorkoutSchema.parse({ name });

  const { userId } = await auth();

  if (!userId) {
    throw new Error("Not authenticated");
  }

  await createWorkoutForUser(userId, validName);

  redirect("/dashboard");
}
