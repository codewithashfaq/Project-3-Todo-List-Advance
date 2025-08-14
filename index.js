document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("todoInput");
  const todoListContainer = document.querySelector(".todo-list-container");
  const todoForm = document.getElementById("todoForm");

  // Load todos from local storage or initialize empty array
  let todoList = JSON.parse(localStorage.getItem("todoData")) || [];

  // Function to render a todo item
  const renderTodo = (todoText) => {
    const div = document.createElement("div");
    div.classList.add("todo-item");
    div.innerHTML = `<li>${todoText}</li> <button class="delete-btn">Delete</button>`;

    // Delete button functionality
    div.querySelector(".delete-btn").addEventListener("click", () => {
      todoList = todoList.filter((item) => item !== todoText);
      localStorage.setItem("todoData", JSON.stringify(todoList));
      div.remove();
    });

    todoListContainer.append(div);
  };

  // Render all todos from local storage on page load
  todoList.forEach((todo) => renderTodo(todo));

  // Add todo event
  todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = todoInput.value.trim();
    if (value && !todoList.includes(value)) {
      todoList.push(value);
      localStorage.setItem("todoData", JSON.stringify(todoList));
      renderTodo(value);
      todoInput.value = "";
    }
  });
});
