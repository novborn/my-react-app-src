import React, { useState } from "react";

function App() {

  const posts = [
    { id: 1, title: "React Tutorial", content: "Learn React basics" },
    { id: 2, title: "Laravel Guide", content: "Laravel API tutorial" },
    { id: 3, title: "Python Course", content: "Python for beginners" }

  ];


const filteredPosts = posts.filter((post) => {
  return post.title;
});

console.log(filteredPosts);


  return (
    <div>
      
      

   
   
    </div>
  );
}

export default App;