import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import PostCard from "../Components/PostCard";

const Home = () => {
  const navigate = useNavigate();

  const handleCreate = () => {
    navigate("/create");
  };

  return (
    <div className="py-8">
      <h1>All Blog Posts</h1>
      <button
        onClick={handleCreate}
        className="bg-blue-600 text-white px-4 py-2 mt-4 mb-4 rounded-md font-semibold hover:bg-blue-700 transition"
      >
        + Create New Post
      </button>
      <PostCard />
    </div>
  );
};

export default Home;
