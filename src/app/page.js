"use client"

import { useEffect, useState} from 'react';

export default function Home() {

  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadTodos = () => {
      const localStorageTodos = localStorage.getItem("todos");
      if (localStorageTodos) {
        setTodos(JSON.parse(localStorageTodos));
        setIsLoading(false);
      }
      setIsLoading(false); 
    };

    loadTodos();
  }, []);
  
  const handleDelete = (id) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
    localStorage.setItem("todos", JSON.stringify(filteredTodos));
  }
  
  const handleCompletedToggle = (id) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTodos(updatedTodos);
  }
  
  return (
    <div>
      {isLoading ? <p>Loading...</p> : null}
      {!isLoading && todos.length === 0 ? <p>No todos found</p> : null}
      
      {todos.length > 0 ? (
        <ul>
          {todos.map((todo) => {
            return (
              <li key={todo.id}>
                {todo.title} - {todo.completed ? "Completed" : "Not Completed"}
                <div>
                  <button onClick={() => handleDelete(todo.id)}>Delete todo item</button>
                  <button onClick={() => handleCompletedToggle(todo.id)}>
                    {todo.completed ? "Mark as not completed" : "Mark as completed"}
                  </button>
                </div>
              </li>
            );
          })}     
        </ul>
      ) : null} 
   

    </div>
 );
}
