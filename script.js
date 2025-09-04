const loadData = () => {
  fetch("https://jsonplaceholder.typicode.com/todos/1") //promise of response
    // .then((response) => response.json())
    .then((res) => res.json()) //promise of json data
    .then((data) => console.log(data));
};

// const loadPost = () => {
//   const url = "https://jsonplaceholder.typicode.com/posts";
//   fetch(url)
//     .then((res) => res.json())
//     //.then((json)=>console.log(json))
//     // .then((json) => displayPost(json));
//     .then((json) => {
//       console.log(json);
//       displayPost(json);
//     });
// };

// const displayPost = (posts) => {
//   //   console.log(posts);
//   posts.forEach((post) => {
//     console.log(post);
//   });
// };

// const person = {
//   name: "selim",
//   fruit: "dalim",
//   dish: "halim",
//   friends: ["alim", "kolim", "lamin"],
//   isRich: false,
//   money: 34000,
// };
// console.log(person, typeof person);
// // JSON -> JS object with Notation
// //JSON.stringify -> JSON
// //JSON.parse -> object

// const personJSON = JSON.stringify(person);

// console.log(personJSON, typeof personJSON);

// //make it again object with parse
// const parseJSON = JSON.parse(personJSON);

// console.log(parseJSON);
