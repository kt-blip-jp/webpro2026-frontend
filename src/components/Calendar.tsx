import Calendar from "react-calendar";
import type { Task } from "../types/Task";
import "./Calendar.css";

interface TaskCalendarProps {
  tasks: Task[];
  onDetail: (task: Task) => void;
}

function TaskCalendar({ tasks, onDetail }: TaskCalendarProps) {

  return (
    <div>
      <h3>カレンダー</h3>

      <Calendar
        tileContent={({ date }) => {
          const dayTasks = tasks.filter(
            (task) =>
              new Date(task.deadline).toDateString() ===
              date.toDateString()
          );

          return (
            <>
              {dayTasks.map((task) => (
                <div
                    key={task.id}
                    className={
                        task.priority === 3
                            ? "calendar-task calendar-high"
                            : task.priority === 2
                            ? "calendar-task calendar-medium"
                            : "calendar-task calendar-low"
                    }
                    onClick={() => onDetail(task)}
                >
                    {task.title}
                </div>
                
              ))}
            </>
          );
        }}
      />
    </div>
  );
}

export default TaskCalendar;