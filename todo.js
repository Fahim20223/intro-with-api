const loadTodo = () => {
  const url = "https://jsonplaceholder.typicode.com/todos";
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayTod(data));
};

// {
// "userId": 1,
// "id": 1,
// "title": "delectus aut autem",
// "completed": false
// },

const displayTod = (todos) => {
  //   console.log(todos);
  //1.get the container
  const todoContainer = document.getElementById("todo-container");
  todoContainer.innerHTML = "";
  todos.forEach((todo) => {
    // console.log(todo);
    //2.get create a Element
    const todoCard = document.createElement("div");
    todoCard.innerHTML = `
    <div class= 'todo-card'>
    <p> ${
      todo.completed == true
        ? ` <i class="fa-regular fa-square-check"></i>`
        : `<i class="fa-solid fa-square-check"></i>`
    }
    </p>
    <h4>
${todo.title}
    </h4>
    </div>
    `;
    todoContainer.appendChild(todoCard);
  });
};
loadTodo();
