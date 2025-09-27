import React, { useState, useEffect } from "react";

function TodoApp() {
	const [todos, setTodos] = useState([]);
	const [input, setInput] = useState("");

	// Load todos from localStorage
	useEffect(() => {
		const storedTodos = JSON.parse(localStorage.getItem("todos"));
		if (storedTodos) setTodos(storedTodos);
	}, []);

	// Save todos to localStorage whenever todos change
	useEffect(() => {
		localStorage.setItem("todos", JSON.stringify(todos));
	}, [todos]);

	// Add new todo
	const addTodo = () => {
		if (!input.trim()) return;
		setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
		setInput("");
	};

	// Toggle todo completion
	const toggleTodo = (id) => {
		setTodos(
			todos.map((todo) =>
				todo.id === id ? { ...todo, completed: !todo.completed } : todo
			)
		);
	};

	// Delete a todo
	const deleteTodo = (id) => {
		setTodos(todos.filter((todo) => todo.id !== id));
	};

	return (
		<div className="todo-app">
			{
				<div className="input-section">
					<input
						type="text"
						value={input}
						onChange={(e) => setInput(e.target.value)}
						placeholder="Enter a new todo"
					/>

					<button onClick={addTodo}> Add</button>
				</div>
			}

			<ul>
				{todos.map((todo) => (
					<li key={todo.id} className="todo-item">
						<span
							onClick={() => toggleTodo(todo.id)}
							style={{
								textDecoration: todo.completed
									? "line-through"
									: "none",
								cursor: "pointer",
							}}
						>
							{todo.text}
						</span>
						<button onClick={() => deleteTodo(todo.id)}>
							Delete
						</button>
					</li>
				))}
			</ul>
		</div>
	);
}

export default TodoApp;
