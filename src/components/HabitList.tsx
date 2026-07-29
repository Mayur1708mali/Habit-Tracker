import HabitItem from "./HabitItem";

export type Habit = { id: string; name: string; completions: Date[] };

type HabitListProps = {
	habits: Habit[];
	deleteHabit: (id: string) => void;
	toggleHabit: (id: string, date: Date) => void;
};

export default function HabitList({
	habits,
	toggleHabit,
	deleteHabit,
}: HabitListProps) {
	if (habits.length === 0) {
		return (
			<p className="text-center text-zinc-50 py-12">
				No habits yet. Add one above to get started!
			</p>
		);
	}

	return (
		<div className="flex flex-col gap-3">
			{habits.map((h) => (
				<HabitItem
					key={h.id}
					habit={h}
					toggleHabit={toggleHabit}
					deleteHabit={deleteHabit}
				/>
			))}
		</div>
	);
}
