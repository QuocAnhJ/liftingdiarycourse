import { db } from "@/db";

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
