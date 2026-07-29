import HabitForm from "./components/HabitForm";
import Header from "./components/Header";
import HabitList from "./components/HabitList";

import HabitProvider from "./context/HabitProvider";
import { useState } from "react";
import { addWeeks, eachDayOfInterval, endOfWeek, startOfWeek } from "date-fns";

function App() {
	const [weekOfSet, setWeekOfSet] = useState(0);

	const week = addWeeks(new Date(), weekOfSet);

	const visibleDates = eachDayOfInterval({
		start: startOfWeek(week, { weekStartsOn: 1 }),
		end: endOfWeek(week, { weekStartsOn: 1 }),
	});

	return (
		<div className="max-w-2xl mx-auto p-4 flex flex-col gap-4">
			<HabitProvider>
				<Header
					visibleDates={visibleDates}
					onNext={() => setWeekOfSet((o) => o + 1)}
					onPrev={() => setWeekOfSet((o) => o - 1)}
				/>
				<HabitForm />
				<HabitList visibleDates={visibleDates} />
			</HabitProvider>
		</div>
	);
}

export default App;
