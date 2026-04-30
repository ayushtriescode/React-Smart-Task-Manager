import { useState, useEffect } from "react";
import TaskInput from "./components/TaskInput";
import { CheckCircleIcon, TrashIcon } from "@heroicons/react/24/outline";
import { CheckCircleIcon as CheckCircleSolid } from "@heroicons/react/24/solid";

function App() {
  const [tasks, setTasks] = useState(() => {
  const saved = localStorage.getItem("my-smart-tasks");
  const initialValue = JSON.parse(saved);
  return initialValue || [];
});
  const [filterStatus, setFilterStatus] = useState("All");

  useEffect(() => {
    localStorage.setItem("my-smart-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (taskText, taskCategory) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      category: taskCategory,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
      ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filterStatus === "Completed") return task.isCompleted;
    if (filterStatus === "Active") return !task.isCompleted;
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-8">
      {/* Container: This centers the content and limits width on desktops */}
      <div className="max-w-2xl mx-auto w-full">
        
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-emerald-400 mb-2">
            Smart Task Manager
          </h1>
          <p className="text-slate-400 text-sm">Focus on what matters today.</p>
        </header>

        <TaskInput onAddTask={handleAddTask} />

        {/* Filter Bar */}
        <div className="flex justify-center items-center gap-1 mb-8 bg-slate-800/30 p-1.5 rounded-2xl border border-slate-700/50 w-full sm:w-fit mx-auto">
          {["All", "Active", "Completed"].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`flex-1 sm:flex-none px-4 sm:px-6 py-2 rounded-xl font-medium transition-all duration-200 text-sm cursor-pointer ${
                filterStatus === status
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Task List */}
        {tasks.length === 0 ? (
          <div className="text-center py-20 bg-slate-800/20 rounded-3xl border border-dashed border-slate-700">
            <p className="text-slate-500 italic">No tasks yet. Ready to start?</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {filteredTasks.map((t) => (
              <li key={t.id} className="group relative flex items-center justify-between bg-slate-800/50 backdrop-blur-sm p-4 sm:p-5 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300">
                <div className="flex items-center gap-4 overflow-hidden">
                  <button onClick={() => toggleTask(t.id)} className="shrink-0 transition-transform active:scale-90">
                    {t.isCompleted ? (
                      <CheckCircleSolid className="w-7 h-7 text-emerald-400" />
                    ) : (
                      <CheckCircleIcon className="w-7 h-7 text-slate-500 hover:text-blue-400" />
                    )}
                  </button>

                  <div className="min-w-0">
                    <h3 className={`text-base sm:text-lg font-medium truncate transition-all ${t.isCompleted ? "line-through text-slate-500" : "text-slate-100"}`}>
                      {t.text}
                    </h3>
                    <span className="inline-block text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 mt-1">
                      {t.category}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => deleteTask(t.id)}
                  className="p-3 rounded-xl bg-red-500/10 text-red-400 opacity-100 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white shrink-0 sm:opacity-0"
                >
                  <TrashIcon className="w-5 h-5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;