import React from "react";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const BlogDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await axios.get(
          `http://localhost:4200/api/posts/${id}`
        );
        setPost(response.data);
      } catch (error) {
        setError("Failed to fetch post");
        console.error("Error fetching post detail", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);
  if (loading) return <div className="text-center mt-8">Loading post...</div>;
  if (error)
    return <div className="text-center mt-8 text-red-600">{error}</div>;
  if (!post)
    return (
      <div className="text-center mt-8 text-gray-600">Post not found.</div>
    );

  return (
    <div className="bg-white p-8 rounded-lg mt-8">
      <h1 className="ext-4xl font-bold mb-4 text-gray-900">{post.title}</h1>
      <p className="text-gray-600 text-sm mb-6">{post.author}</p>
      <div className="max-w-none text-gray-800">
        <p>{post.content}</p>
      </div>
      <div className="mt-8 flex justify-end">
        <Link
          to={`/edit/${post._id}`}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Edit Post
        </Link>
        <Link
          to="/"
          className="bg-gray-500 text-white px-5 py-2 rounded-lg hover:bg-gray-600 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default BlogDetail;
