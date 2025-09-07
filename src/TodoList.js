import React, { useState } from 'react'

function TodoList(props) {
  const [isEditting, setIsEditting] = useState(false)
  const [todoData, setTodoData] = useState(props.todo.data)
  return (
  <>
    <li>
      {(isEditting) ? <input type='text' value={todoData} onChange={(e)=>{setTodoData(e.target.value)}} /> : <span>{props.todo.data}</span>}
    </li> 
    <button onClick={()=>{
      props.delete();
      }
      }>Done</button>
      <button onClick={()=>{
        setIsEditting(!isEditting);
        props.edit(todoData);
      }}>{(isEditting) ? "Save" : "Edit"}</button>
    </>
  );
}

export default TodoList