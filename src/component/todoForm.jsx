import React, {useState} from 'react';
import {useTodo} from '../context/todocontext';
function TodoForm(){
    const [todo,setTodo]=useState("");
    const {addTodo}=useTodo();

    const add=(e)=>{
        e.preventDefault();
        if(!todo)
        return;
        addTodo({text: todo, completed:false});
        setTodo("");

    }

    return (
        <form onSubmit={add} className="flex items-center gap-2">
            <input 
            type="text" 
            placeholder="Enter your todo" 
            className="flex-1 px-4 py-3 rounded-md text-black outline-stone-800" 
            value={todo} 
            onChange={(e)=>setTodo(e.target.value)} />
            <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded-md transition">
            Add Todo
            </button>
        </form>
    )
}
export default TodoForm;