const loadUsers = () => {
  const url = "https://jsonplaceholder.typicode.com/users";
  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      displayUsers(data);
    });
};

const displayUsers = (users) => {
  // {
  // "id": 1,
  // "name": "Leanne Graham",
  // "username": "Bret",
  // "email": "Sincere@april.biz",
  // "address": {
  // "street": "Kulas Light",
  // "suite": "Apt. 556",
  // "city": "Gwenborough",
  // "zipcode": "92998-3874",
  // "geo": {
  // "lat": "-37.3159",
  // "lng": "81.1496"
  // }
  // },
  // "phone": "1-770-736-8031 x56442",
  // "website": "hildegard.org",
  // "company": {
  // "name": "Romaguera-Crona",
  // "catchPhrase": "Multi-layered client-server neural-net",
  // "bs": "harness real-time e-markets"
  // }
  // },
  //   console.log(users);
  //1.get the container
  const usersContainer = document.getElementById("users-container");
  usersContainer.innerHTML = "";

  users.forEach((user) => {
    //2.create an Element
    const userCard = document.createElement("div");
    userCard.innerHTML = `
    <div class = "user-div"> 
    <p>${user.email} </p>
    <p>${user.address} </p>
    <p>${user.phone} </p>
    <p>${user.name} </p>
    <p>${user.website} </p>
    </div>
    `;
    usersContainer.appendChild(userCard);
  });
};

loadUsers();
