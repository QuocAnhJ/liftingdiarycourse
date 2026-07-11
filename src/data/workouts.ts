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
