import { auth } from "@clerk/nextjs/server";

import { NewWorkoutForm } from "./new-workout-form";

export default async function NewWorkoutPage() {
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  return <NewWorkoutForm />;
}
