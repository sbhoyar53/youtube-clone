import { Comment } from "./Comment";
import type { commentdata } from "../types/commentInterface";

const commentsData: commentdata[] = [
  {
    name: "Swati S",
    text: "This is the main comment",
    replies: [
      {
        name: "User1",
        text: "First reply",
        replies: [],
      },
      {
        name: "User2",
        text: "Second reply with nested",
        replies: [
          {
            name: "User3",
            text: "Nested reply",
            replies: [],
          },
          {
            name: "User4",
            text: "Another nested reply",
            replies: [
              {
                name: "User5",
                text: "Deeply nested reply",
                replies: [],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Swati B",
    text: "This is the main comment 2",
    replies: [
      {
        name: "User1",
        text: "First reply",
        replies: [],
      },
      {
        name: "User2",
        text: "Second reply with nested",
        replies: [
          {
            name: "User3",
            text: "Nested reply",
            replies: [],
          },
          {
            name: "User4",
            text: "Another nested reply",
            replies: [
              {
                name: "User5",
                text: "Deeply nested reply",
                replies: [],
              },
            ],
          },
        ],
      },
    ],
  },
];

// Recursive component for rendering nested comments
const CommentsList = ({ comments }: { comments: commentdata[] }) => {
  return (
    <>
      {comments.map((comment, index) => (
        <div key={index}>
          <Comment data={comment} />
          {comment.replies.length > 0 && (
            <div className="ml-6 border-l-2 border-border pl-4">
              <CommentsList comments={comment.replies} />
            </div>
          )}
        </div>
      ))}
    </>
  );
};

export const CommentsContainer = () => {
  return (
    <div className="mt-6 max-w-2xl">
      <h2 className="font-bold text-lg mb-4">Comments:</h2>
      <CommentsList comments={commentsData} />
    </div>
  );
};
