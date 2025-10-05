"use client"

import { useState } from "react"; 

const Form = () => {


    const [todoobject, setTodoobject] = useState({
        title: "",
        completed: false
    });
    
    const handleInputChange = (event) => {
          console.log(event.target.name);
          if(event.target.name === "completed"){
            setTodoobject({...todoobject, completed: event.target.checked})
          return;
    };
          setTodoobject({...todoobject, [event.target.name]: event.target.value,})
  }
  
    const handleSubmit = (event) => {
        event.preventDefault();
    
    // check if there is already an array of todos in local storage
    const localStorageTodos = localStorage.getItem("todos");

    if (!todoobject.title) {
      alert("Please enter a title");
      return;
    }
    
    const todoWithId = { ...todoobject, id: Date.now().toString() };

    if (localStorageTodos) {
      localStorage.setItem("todos", JSON.stringify([...JSON.parse(localStorageTodos), todoWithId]));
    } else {
      localStorage.setItem("todos", JSON.stringify([todoWithId]));
    }
    
  };
  
  return (
    <div>
      <form className='p-4 bg-gray-900' onSubmit={handleSubmit}>
        <label htmlFor='title'>Todo</label>
        <input type="text" placeholder='Enter Todo' name='title' id='title' className='ml-4 p-2 text-gray' 
        onChange={handleInputChange} value={todoobject.title}/>

        <label htmlFor='completed' className='p-4'>completed</label>
        <input type="checkbox" name='completed' id='completed' className='ml-2'
        onChange={handleInputChange} checked={todoobject.completed}/>
        <button type="submit">Submit todo item</button>
      </form>
    </div>
  )
}

export default Form