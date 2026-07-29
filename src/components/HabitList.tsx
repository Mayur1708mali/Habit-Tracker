import { useHabits } from "../context/useHabits";
import HabitItem from "./HabitItem";

type HabitListProps = {
	visibleDates: Date[];
};

export default function HabitList({ visibleDates }: HabitListProps) {
	const { habits } = useHabits();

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
				<HabitItem key={h.id} habit={h} visibleDates={visibleDates} />
			))}
		</div>
	);
}
