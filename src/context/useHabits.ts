import { createContext, useContext } from "react";
import z from "zod";

const HabitSchema = z.object({
    id: z.string(),
    name: z.string(),
    completions: z.array(z.date())
})

export type Habit = z.infer<typeof HabitSchema>

const ContextSchema = z.object({
    habits: z.array(HabitSchema),
    addHabit: z.function({input: [z.string()], output: z.void()}),
    deleteHabit: z.function({input: [z.string()], output: z.void()}),
    toggleHabit: z.function({input: [z.string(), z.date()], output: z.void()}),
})

type Context = z.infer<typeof ContextSchema>;

export const HabitContext = createContext<null | Context>(null);

export const useHabits = () => {
	const habitContext = useContext(HabitContext);
	if (habitContext == null) throw new Error("Null Context");

	return habitContext;
};