// import Post from "../models/Post.js";
// import asyncHandler from "../utils/asyncHandler.js";

// //get All posts
// const getPosts = asyncHandler(async (req, res) => {
//   const posts = await Post.find({});
//   res.json(posts);
// });

// //Get single post by id
// const getPostById = asyncHandler(async (req, res) => {
//   const post = await Post.findById(req.params.id);

//   if (!post) {
//     res.status(404);
//     throw new Error("Post not found");
//   }
//   res.json(post);
// });

// //Create new post
// const createPost = asyncHandler(async (req, res) => {
//   const { title, content, author } = req.body;

//   if (!title || !content || !author) {
//     res.status(404);
//     throw new Error(
//       "Please enter all required fields: title, content, and author"
//     );
//   }
//   const post = new Post({ title, content, author });
//   const createdPost = await post.save();
//   res.status(201).json(createdPost);
// });

// //Update post
// const updatePost = asyncHandler(async (req, res) => {
//   const { title, content, author } = req.body;

//   const post = await Post.findById(req.params.id);

//   if (!post) {
//     res.status(404);
//     throw new Error("Post not found");
//   }

//   post.title = title ?? post.title;
//   post.content = content ?? post.content;
//   post.author = author ?? post.author;

//   const updatePost = await post.save();
//   res.json(updatedPost);
// });

// const deletePost = asyncHandler(async (req, res) => {
//   const post = await Post.findById(req.params.id);

//   if (!post) {
//     res.status(404);
//     throw new Error("Post not found");
//   }

//   await post.deleteOne();
//   res.json({ message: "Post removed successfully" });
// });

// export { getPosts, getPostById, createPost, updatePost, deletePost };

import Post from "../models/Post.js";
import asyncHandler from "../utils/asyncHandler.js";

// Get all posts
const getPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find({});
  res.json(posts);
});

// Get single post by ID
const getPostById = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  res.json(post);
});

// Create new post
const createPost = asyncHandler(async (req, res) => {
  const { title, content, author } = req.body;

  if (!title || !content) {
    res.status(400);
    throw new Error("Title and content are required");
  }

  const post = new Post({
    title,
    content,
    author: author || "Anonymous",
  });

  const createdPost = await post.save();
  res.status(201).json(createdPost);
});

// Update post
const updatePost = asyncHandler(async (req, res) => {
  const { title, content, author } = req.body;

  const post = await Post.findById(req.params.id);

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  post.title = title ?? post.title;
  post.content = content ?? post.content;
  post.author = author ?? post.author;

  const updatedPost = await post.save();
  res.json(updatedPost);
});

// Delete post
const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  await post.deleteOne();
  res.json({ message: "Post removed successfully" });
});

export { getPosts, getPostById, createPost, updatePost, deletePost };
