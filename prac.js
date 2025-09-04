const loadComment = () => {
  const url = "https://jsonplaceholder.typicode.com/comments";
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      //   console.log(data);
      displayComment(data);
    });
};
const displayComment = (comments) => {
  //     {
  // "postId": 1,
  // "id": 1,
  // "name": "id labore ex et quam laborum",
  // "email": "Eliseo@gardner.biz",
  // "body": "laudantium enim quasi est quidem magnam voluptate ipsam eos tempora quo necessitatibus dolor quam autem quasi reiciendis et nam sapiente accusantium"
  // },

  //   console.log(comment);

  //1.get the container

  const commentContainer = document.getElementById("comment-container");
  //   console.log(commentContainer);
  commentContainer.innerHTML = "";
  comments.forEach((comment) => {
    //2.create an Element
    const commentCard = document.createElement("div");
    commentCard.innerHTML = `
<div class='comment-card'>
 <p>name:${comment.name} </p>
 <p>Email: ${comment.email} </p>
 <p>${comment.body} </p>
</div>
`;
    commentContainer.appendChild(commentCard);
  });
};
loadComment();
