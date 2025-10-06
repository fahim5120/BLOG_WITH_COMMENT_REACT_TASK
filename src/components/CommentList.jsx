import React from "react";

export default function CommentList({ comments }) {
  if (comments.length === 0) return <p>No comments yet.</p>;

  return (
    <ul>
      {comments.map(comment => (
        <li key={comment.id} style={{ marginBottom: "10px" }}>
          <strong>{comment.name}</strong>: {comment.text}
        </li>
      ))}
    </ul>
  );
}
