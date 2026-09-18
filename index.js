const formContainer = document.querySelector(".form-container");
const inputText = document.querySelector("#input-text");
const todoListSection = document.querySelector(".todo-list-section");

const getLocalTodoList = () => {
  try {
    const data = JSON.parse(localStorage.getItem("todo"));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

let localTodolist = getLocalTodoList() || [];

const generateElement = (item) => {
  const todoItem = document.createElement("ul");
  todoItem.classList.add("todo-list-items");

  const li = document.createElement("li");
  li.textContent = item;

  const button = document.createElement("button");
  button.textContent = "Delete";
  button.classList.add("delete-btn");

  todoItem.append(li, button);
  todoListSection.append(todoItem);
};

// Function to render a todo item
const showTodo = () => {
  localTodolist.forEach((item) => {
    generateElement(item);
  });
};

window.onload = showTodo;

formContainer.addEventListener("click", (e) => {
  e.preventDefault();

  // Add button functionality
  if (e.target.classList.contains("add-todo-btn")) {
    const todoInput = inputText.value.trim();

    if (inputText.value.trim(todoInput) === "") return;

    if (!localTodolist.includes(todoInput)) {
      localTodolist.push(todoInput);
      generateElement(todoInput);
    }

    localStorage.setItem("todo", JSON.stringify(localTodolist));
    inputText.value = "";
  }

  // Delete button functionality
  else if (e.target.classList.contains("delete-btn")) {
    let removeText = e.target.previousElementSibling.textContent.toLowerCase();

    localTodolist = localTodolist.filter(
      (item) => item.toLowerCase() !== removeText,
    );

    localStorage.setItem("todo", JSON.stringify(localTodolist));

    let removeNode = e.target.parentElement;
    removeNode.remove();
  }
});
