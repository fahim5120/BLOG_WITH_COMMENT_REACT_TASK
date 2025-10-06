// import React from "react";
import { Link } from "react-router-dom";

// dummy blog post
const posts = [
    { id: 1, content: "Your comment about MERN STACK" },
    { id: 2, content: "Exploring new ideas and trends in the tech world" },
    { id: 3, content: "Understanding React hooks and best practices" },
];
function Home() {
    return (
        <div className="min-h-screen bg-gray-50 py-10 px-6">
            <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-4xl font-extrabold text-gray-800 mb-4">Blogs</h1>
                <p className="text-lg text-gray-600 mb-10">
                    Welcome to our blog section! Here you’ll find insightful articles,
                    tutorials, and updates. Explore posts and share your thoughts in the
                    comments section below each one.
                </p>
            </div>

            {/* Blog Cards */}
            <div className="max-w-5xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                    <div
                        key={post.id}
                        className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100"
                    >
                        <h2 className="text-xl font-semibold text-gray-800 mb-3">
                            Blog {post.id}
                        </h2>
                        <p className="text-gray-600 mb-4">
                            {post.content}
                        </p>
                        <Link
                            to={`/post/${post.id}`}
                            className="inline-block text-blue-600 font-medium hover:text-blue-800 hover:underline transition-colors"
                        >
                            Read more
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;
