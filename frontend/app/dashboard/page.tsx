"use client";

import { useEffect, useState } from "react";
import { getTasks, createTask, deleteTask } from "../../lib/api/tasks";
import { Progress } from "../../@/components/ui/progress";
import { Card } from "../../@/components/ui/card";

export default function DashboardPage() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    // const data = await getTasks();
    const data = [
      { id: "1", title: "Learn Next.js", date: "2025-08-12", status: "completed" },
      { id: "2", title: "Study React Hooks", date: "2025-08-12", status: "in-progress" },
      { id: "3", title: "Read about TypeScript", date: "2025-08-12", status: "pending" },
    ];
    setTasks(data);
  };

  const handleCreate = async () => {
    await createTask(title, "Sample description");
    setTitle("");
    fetchTasks();
  };

  const handleDelete = async (id: string) => {
    await deleteTask(id);
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const today = "2025-08-12"; // dummy "today"
  const todayTasks = tasks.filter(t => t.date === today);
  const completed = todayTasks.filter(t => t.status === "completed").length;
  const progress = todayTasks.length ? Math.round((completed / todayTasks.length) * 100) : 0;


  return (
    <div className="p-6 space-y-6">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Kamal's Learning Tracker</h1>
        <span className="text-gray-600">{today}</span>
      </header>

      <Card className="p-4">
        <h2 className="font-semibold mb-2">Progress</h2>
        <Progress value={progress} className="h-3" />
        <p className="text-sm mt-2">{progress}% completed</p>
      </Card>

      <Card className="p-4 space-y-2">
        <h2 className="font-semibold mb-2">Today's Tasks</h2>
        {todayTasks.map(task => (
          <div key={task.id} className="flex justify-between border-b py-2 last:border-0">
            <span>{task.title}</span>
            <span>
              {task.status === "completed" && "✅"}
              {task.status === "in-progress" && "⏳"}
              {task.status === "pending" && "❌"}
            </span>
          </div>
        ))}
      </Card>

      <button className="bg-blue-600 text-white px-4 py-2 rounded">+ Add Task</button>
    </div>
  );
}






