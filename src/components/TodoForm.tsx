

import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addTodo, updateTodo } from "./slice/todoSlice";
import type { Todo } from "./types/types";
import type { AppDispatch } from "./store/store";

interface Props {
  currentTodo: Todo | null;
  setCurrentTodo: React.Dispatch<React.SetStateAction<Todo | null>>;
}

const categories: Todo["category"][] = ["Work", "Personal", "Study"];

const TodoForm: React.FC<Props> = ({ currentTodo, setCurrentTodo }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Todo["category"]>("Work");

  useEffect(() => {
    if (currentTodo) {
      setTitle(currentTodo.title);
      setCategory(currentTodo.category);
    }
  }, [currentTodo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    if (currentTodo) {
      dispatch(updateTodo({ ...currentTodo, title, category }));
      setCurrentTodo(null);
    } else {
      dispatch(addTodo({ id: Date.now(), title, category }));
    }

    setTitle("");
    setCategory("Work");
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task..."
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value as Todo["category"])}
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      <button type="submit">{currentTodo ? "Update" : "Add"}</button>
    </form>
  );
};

export default TodoForm;