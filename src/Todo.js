import React, { useState } from 'react'
import TodoList from './TodoList';

function Todo(props) {
    const [val, setVal] = useState("");
    const [todos, setTodos] = useState([]);
    function todoDelete(id){
      let remainingTodo = todos.filter((todo) => todo.id != id);
      setTodos(remainingTodo);
    }
    function todoEdit(id, newTodo){
      let upDatedTodo = todos.map((todo)=>{
        if(todo.id == id) todo.data = newTodo;
        return todo;
      })
      setTodos(upDatedTodo);
    }
  return (
    <div>
        <input type='text' placeholder="What's Your next todo" value={val} onChange={(ev)=>setVal(ev.target.value)} /> 
        <button onClick={()=>setTodos([...todos, {data: val, id: (new Date()).getTime()}])}>Add</button><br/>
        {todos.map((todo) => <TodoList 
                                  todo = {todo}
                                  delete = {() => todoDelete(todo.id)}
                                  edit = {(newTodo) => todoEdit(todo.id, newTodo)}
                             /> )}
    </div>
  )
}

export default Todo