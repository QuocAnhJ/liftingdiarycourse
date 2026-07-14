import { auth } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";

import { getWorkoutForUser } from "@/data/workouts";
import { EditWorkoutForm } from "./edit-workout-form";

export default async function EditWorkoutPage({
  params,
}: {
  params: Promise<{ workoutId: string }>;
}) {
  const { workoutId } = await params;
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  const workout = await getWorkoutForUser(userId, workoutId);

  if (!workout) {
    notFound();
  }

  return <EditWorkoutForm workoutId={workout.id} name={workout.name ?? ""} />;
}
