import { createSlice,type PayloadAction } from "@reduxjs/toolkit";
import { type Todo } from "../types/types";


//load from local storage
const savedTodos:Todo[]=JSON.parse(localStorage.getItem("todos")||"[]");

interface TodoState{
    items:Todo[];
}

const initialState:TodoState={
    items:savedTodos,
};

const todoSlice=createSlice({
    name:"todos",
    initialState,
    reducers:{
        addTodo:(state,action:PayloadAction<Todo>)=>{
            state.items.push(action.payload);
            localStorage.setItem("todos",JSON.stringify(state.items));
        },

        updateTodo:(state,action:PayloadAction<Todo>)=>{
            const index=state.items.findIndex((item)=>item.id === action.payload.id);
            if(index !==-1){
                state.items[index]=action.payload;
                localStorage.setItem("todos",JSON.stringify(state.items));
            }
        },
        deleteTodo:(state,action:PayloadAction<number>)=>{
            state.items=state.items.filter((item)=>item.id !== action.payload);
            localStorage.setItem("todos",JSON.stringify(state.items));
        }
    }
});

export const {addTodo,updateTodo,deleteTodo}=todoSlice.actions;

export default todoSlice.reducer;