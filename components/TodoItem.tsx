'use client';

import { useState } from 'react';
import { Todo, Priority } from '@/app/page';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

const priorityConfig: Record<Priority, { color: string; dot: string; label: string }> = {
  low: {
    color: 'text-emerald-400',
    dot: 'bg-emerald-400',
    label: 'Low',
  },
  medium: {
    color: 'text-amber-400',
    dot: 'bg-amber-400',
    label: 'Med',
  },
  high: {
    color: 'text-red-400',
    dot: 'bg-red-400',
    label: 'High',
  },
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [isDeleting, setIsDeleting] = useState(false);

  const { dot } = priorityConfig[todo.priority];

  const handleEdit = () => {
    if (isEditing) {
      const trimmed = editText.trim();
      if (trimmed && trimmed !== todo.text) {
        onEdit(todo.id, trimmed);
      } else {
        setEditText(todo.text);
      }
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => onDelete(todo.id), 200);
  };

  return (
    <div
      className={`group flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-3 shadow-lg transition-all duration-200 hover:bg-white/15 hover:border-white/30 ${
        isDeleting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      } ${todo.completed ? 'opacity-70' : ''}`}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
          todo.completed
            ? 'bg-violet-500 border-violet-500'
            : 'border-white/40 hover:border-violet-400'
        }`}
      >
        {todo.completed && (
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
      </button>

      {/* Text / Edit Input */}
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            autoFocus
            type="text"
            value={editText}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleEdit}
            className="w-full bg-white/10 text-white text-sm outline-none border-b border-violet-400 pb-0.5"
          />
        ) : (
          <span
            className={`text-sm font-medium block truncate ${
              todo.completed ? 'line-through text-purple-400' : 'text-white'
            }`}
          >
            {todo.text}
          </span>
        )}
      </div>

      {/* Priority Badge */}
      <div className="flex-shrink-0 flex items-center gap-1">
        <span className={`w-2 h-2 rounded-full ${dot}`} />
      </div>

      {/* Action Buttons */}
      <div className="flex-shrink-0 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {/* Edit */}
        <button
          onClick={handleEdit}
          className="p-1.5 rounded-lg text-purple-300 hover:text-white hover:bg-white/20 transition-all duration-150"
          title={isEditing ? 'Save' : 'Edit'}
        >
          {isEditing ? (
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          )}
        </button>

        {/* Delete */}
        <button
          onClick={handleDelete}
          className="p-1.5 rounded-lg text-purple-300 hover:text-red-400 hover:bg-red-400/20 transition-all duration-150"
          title="Delete"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
