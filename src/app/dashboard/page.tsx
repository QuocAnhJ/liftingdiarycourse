"use client";

import { useState, useSyncExternalStore } from "react";
import { format, isSameDay } from "date-fns";
import { CalendarIcon, Dumbbell } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type WorkoutSet = {
  reps: number;
  weightKg: number;
};

type WorkoutExercise = {
  name: string;
  sets: WorkoutSet[];
};

type WorkoutLog = {
  id: string;
  date: Date;
  title: string;
  exercises: WorkoutExercise[];
};

const mockWorkoutLogs: WorkoutLog[] = [
  {
    id: "1",
    date: new Date(),
    title: "Push Day",
    exercises: [
      {
        name: "Bench Press",
        sets: [
          { reps: 5, weightKg: 100 },
          { reps: 5, weightKg: 100 },
          { reps: 5, weightKg: 100 },
        ],
      },
      {
        name: "Overhead Press",
        sets: [
          { reps: 8, weightKg: 50 },
          { reps: 8, weightKg: 50 },
        ],
      },
      {
        name: "Tricep Pushdown",
        sets: [
          { reps: 12, weightKg: 25 },
          { reps: 12, weightKg: 25 },
          { reps: 12, weightKg: 25 },
        ],
      },
    ],
  },
  {
    id: "2",
    date: new Date(),
    title: "Core Finisher",
    exercises: [
      {
        name: "Hanging Leg Raise",
        sets: [
          { reps: 15, weightKg: 0 },
          { reps: 15, weightKg: 0 },
        ],
      },
    ],
  },
];

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export default function DashboardPage() {
  const isClient = useIsClient();
  const [selectedDate, setSelectedDate] = useState<Date>();

  if (!isClient) {
    return null;
  }

  const activeDate = selectedDate ?? new Date();

  const workoutsForSelectedDate = mockWorkoutLogs.filter((log) =>
    isSameDay(log.date, activeDate)
  );

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          View your workouts logged for a given day.
        </p>
      </div>

      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-fit justify-start font-normal"
          >
            <CalendarIcon />
            {format(activeDate, "do MMM yyyy")}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={activeDate}
            onSelect={(date) => date && setSelectedDate(date)}
          />
        </PopoverContent>
      </Popover>

      <div className="flex flex-col gap-4">
        {workoutsForSelectedDate.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center gap-2 py-8 text-center">
              <Dumbbell className="size-8 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                No workouts logged for {format(activeDate, "do MMM yyyy")}.
              </p>
            </CardContent>
          </Card>
        ) : (
          workoutsForSelectedDate.map((workout) => (
            <Card key={workout.id}>
              <CardHeader>
                <CardTitle>{workout.title}</CardTitle>
                <CardDescription>
                  {format(workout.date, "do MMM yyyy")}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {workout.exercises.map((exercise) => (
                  <div
                    key={exercise.name}
                    className="flex flex-col gap-2 rounded-lg bg-muted/50 p-3"
                  >
                    <span className="text-sm font-medium">
                      {exercise.name}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {exercise.sets.map((set, index) => (
                        <Badge key={index} variant="secondary">
                          {set.reps} × {set.weightKg}kg
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
