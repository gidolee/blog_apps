import express from "express";
const router = express.Router(); // express.Router() is still a function call
import {
  // Importing named exports
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} from "../controllers/postController.js"; // Note the .js extension

router.route("/").get(getPosts).post(createPost);
router.route("/:id").get(getPostById).put(updatePost).delete(deletePost);

export default router; // Using default export
