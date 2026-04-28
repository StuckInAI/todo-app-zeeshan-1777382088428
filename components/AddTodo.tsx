'use client';

import { useState } from 'react';
import { Priority } from '@/app/page';

interface AddTodoProps {
  onAdd: (text: string, priority: Priority) => void;
}

export default function AddTodo({ onAdd }: AddTodoProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed, priority);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="flex gap-2 bg-white/10 backdrop-blur-sm rounded-2xl p-2 border border-white/20 shadow-xl">
        <input
          type="text"
          value={text}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 bg-transparent text-white placeholder-purple-300 outline-none px-3 py-2 text-sm"
        />
        <select
          value={priority}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setPriority(e.target.value as Priority)}
          className="bg-white/10 text-white text-xs rounded-xl px-2 py-1 outline-none border border-white/20 cursor-pointer"
        >
          <option value="low" className="bg-purple-900 text-white">Low</option>
          <option value="medium" className="bg-purple-900 text-white">Med</option>
          <option value="high" className="bg-purple-900 text-white">High</option>
        </select>
        <button
          type="submit"
          className="bg-violet-500 hover:bg-violet-400 text-white font-semibold px-5 py-2 rounded-xl text-sm transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/30 active:scale-95"
        >
          Add
        </button>
      </div>
    </form>
  );
}
