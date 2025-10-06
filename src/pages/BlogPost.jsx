import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import CommentForm from "../components/CommentForm";
import CommentList from "../components/CommentList";

// Dummy posts
const posts = [
    { id: 1, content: "Your comment about MERN STACK" },
    { id: 2, content: "Exploring new ideas and trends in the tech world" },
    { id: 3, content: "Understanding React hooks and best practices" },
];

export default function BlogPost() {
    const { id } = useParams();
    const post = posts.find(p => p.id === parseInt(id));

    const [comments, setComments] = useState([]);

    const addComment = (name, text) => {
        setComments(prev => [...prev, { name, text, id: Date.now() }]);
    };

    return (
        <div className="p-6 max-w-3xl mx-auto bg-white rounded-xl shadow-lg">
            <Link
                to="/"
                className="inline-block mb-4 text-blue-600 hover:text-blue-800 font-medium transition-colors"
            >
                Back to Home
            </Link>


            <p className="text-gray-700 leading-relaxed mb-6">{post.content}</p>

            <div className="border-t border-gray-200 pt-5">
                <h3 className="text-2xl font-semibold mb-4 text-gray-800">Comments</h3>

                <CommentForm onAddComment={addComment} />
                <div style={{
                    marginTop: "20px",
                    padding: "15px",
                    borderTop: "1px solid #ddd",
                    backgroundColor: "#f9f9f9",
                    borderRadius: "8px"
                }}>
                    <CommentList comments={comments} />
                </div>
            </div>
        </div>
    );
}
