
// const getPosts = async () => {
//   const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//   return res.json();

// }

const getPosts = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  if(!res.ok){
    throw new Error("Failed to fetch posts.")
  }
  return res.json();
}


// const getPosts = async () => {
//   try{
//     const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//   return res.json();
//   }catch(err){
//     throw new Error("Failed to fetch")
//   }

// }

const PostsPage = async () => {
  // const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  // const posts = await res.json();

  const posts = await getPosts();

  return (
    <div className="max-w-7xl mx-auto mt-8">
      <h2 className="text-2xl font-semibold">Posts are coming soon:{posts.length}</h2>
    </div>
  );
};

export default PostsPage;