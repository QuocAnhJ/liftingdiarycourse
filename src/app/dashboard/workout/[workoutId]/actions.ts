"use server";

import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { z } from "zod";

import { updateWorkoutNameForUser } from "@/data/workouts";

const updateWorkoutSchema = z.object({
  workoutId: z.string(),
  name: z.string().trim().min(1).nullable(),
});

export async function updateWorkout(workoutId: string, name: string | null) {
  const { workoutId: validWorkoutId, name: validName } =
    updateWorkoutSchema.parse({ workoutId, name });

  const { userId } = await auth();

  if (!userId) {
    throw new Error("Not authenticated");
  }

  await updateWorkoutNameForUser(userId, validWorkoutId, validName);

  redirect("/dashboard");
}
