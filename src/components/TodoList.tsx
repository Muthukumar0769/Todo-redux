import type React from "react";
import { useDispatch, useSelector } from "react-redux";
import type{ AppDispatch, RootState } from "./store/store";
import { useState } from "react";
import type { Todo } from "./types/types";
import { deleteTodo } from "./slice/todoSlice";
import  TodoForm  from "./TodoForm";



const TodoList:React.FC=()=>{
    const dispatch=useDispatch<AppDispatch>();
    const items=useSelector((state:RootState)=>state.todos.items);

    const [currentTodo,setCurrentTodo]=useState<Todo | null>(null);
    const [filter,setFilter]=useState<"All" | Todo["category"]>("All");
    const [search,setSearch]=useState("");
    const [currentPage,setCurrentPage]=useState(1);
    const todosPerPage=5;

    const filteredTodos=items.filter((item)=>(filter==="All" ? true : item.category===filter))
                             .filter((item)=>item.title.toLowerCase().includes(search.toLowerCase()));

//pagination logic

const indexOfLast=currentPage*todosPerPage;
const indexOfFirst=indexOfLast-todosPerPage;
const currentTodos=filteredTodos.slice(indexOfFirst,indexOfLast);
const totalPages=Math.ceil(filteredTodos.length/todosPerPage);

  return (
    <div className="todo-container">
      <h1>Todo App</h1>

      <TodoForm currentTodo={currentTodo} setCurrentTodo={setCurrentTodo} />

      <div className="controls">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as any)}
        >
          <option value="All">All</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Study">Study</option>
        </select>

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

{currentTodos.length === 0 ? (
  <p style={{ textAlign: "center", marginTop: "20px" }}>No Data</p>
) : (
  <table className="todo-table">
    <thead>
      <tr>
        <th>Title</th>
        <th>Category</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {currentTodos.map((todo) => (
        <tr key={todo.id}>
          <td>{todo.title}</td>
          <td>{todo.category}</td>
          <td>
            <button className="edit-btn" onClick={() => setCurrentTodo(todo)}>
              Edit
            </button>
            <button
              className="delete-btn"
              onClick={() => dispatch(deleteTodo(todo.id))}
            >
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
)}
      {/* Pagination */}
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
          <button
            key={num}
            onClick={() => setCurrentPage(num)}
            className={num === currentPage ? "active" : ""}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );

 };

 export default TodoList;

