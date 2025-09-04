const loadPost = () => {
  const url = "https://jsonplaceholder.typicode.com/posts";
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      //   console.log(data);
      displayPost(data);
    });
};

//{userId: 1, id: 2, title: 'qui est esse', body: 'est rerum tempore vitae\nsequi sint nihil reprehend…aperiam non debitis possimus qui neque nisi nulla'}

const displayPost = (posts) => {
  //1.get the container and empty the container
  const postContainer = document.getElementById("post-container");
  postContainer.innerHTML = "";
  posts.forEach((post) => {
    console.log(post);
    //2.create element

    const postCard = document.createElement("div");
    postCard.innerHTML = `<div class="post-card">
        <h1>${post.title}</h1>
        <p>
         ${post.body}
        </p>
      </div>`;

    //3.add to the container (appendChild)

    postContainer.appendChild(postCard);
  });
};
loadPost();
