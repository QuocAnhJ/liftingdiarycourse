import { and, eq } from "drizzle-orm";

import { db } from "@/db";
import { workouts } from "@/db/schema";

export async function createWorkoutForUser(userId: string, name: string | null) {
  const [workout] = await db
    .insert(workouts)
    .values({ userId, name })
    .returning();

  return workout;
}

export async function getWorkoutsForUser(userId: string) {
  return db.query.workouts.findMany({
    where: { userId },
    orderBy: { startedAt: "desc" },
    with: {
      workoutExercises: {
        orderBy: { order: "asc" },
        with: {
          exercise: true,
          sets: {
            orderBy: { setNumber: "asc" },
          },
        },
      },
    },
  });
}

export type WorkoutWithExercises = Awaited<
  ReturnType<typeof getWorkoutsForUser>
>[number];

export async function getWorkoutForUser(userId: string, workoutId: string) {
  return db.query.workouts.findFirst({
    where: { id: workoutId, userId },
    with: {
      workoutExercises: {
        orderBy: { order: "asc" },
        with: {
          exercise: true,
          sets: {
            orderBy: { setNumber: "asc" },
          },
        },
      },
    },
  });
}

export async function updateWorkoutNameForUser(
  userId: string,
  workoutId: string,
  name: string | null
) {
  const [workout] = await db
    .update(workouts)
    .set({ name })
    .where(and(eq(workouts.id, workoutId), eq(workouts.userId, userId)))
    .returning();

  return workout;
}
