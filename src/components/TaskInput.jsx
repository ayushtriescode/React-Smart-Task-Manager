import { useState } from "react";

function TaskInput({ onAddTask }) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Work");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim() === "") return;

    onAddTask(text, category);
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSubmit(e);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-800/80 p-2 rounded-2xl flex-col sm:flex-row border border-slate-700 flex gap-2 shadow-2xl mb-12"
    >
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 bg-transparent px-4 py-3 text-slate-100 outline-none placeholder:text-slate-500"
        placeholder="Enter your next milestone..."
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        onKeyDown={handleKeyDown}
        className="bg-slate-900 text-slate-300 px-3 py-2 rounded-xl border border-slate-700 outline-none text-sm cursor-pointer"
      >
        <option value="Work">Work</option>
        <option value="Personal">Personal</option>
        <option value="Education">Education</option>
      </select>

      <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-blue-600/20 active:scale-95 cursor-pointer">
        Add Task
      </button>
    </form>
  );
}

export default TaskInput;
