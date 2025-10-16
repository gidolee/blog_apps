import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import BlogDetail from "./pages/BlogDetail";
import EditPost from "./pages/EditPost";
import CreatePost from "./pages/CreatePost";

const App = () => {
  return (
    <Router>
      <div className="container mx-auto p-4">
        <h1>📝 Blog App</h1>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:id" element={<BlogDetail />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/edit/:id" element={<EditPost />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
