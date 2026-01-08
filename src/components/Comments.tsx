import { useState } from "react";
import type { Comment } from "../types/youtube";

interface CommentItemProps {
  comment: Comment;
  depth?: number;
}

// Recursive Comment Component
const CommentItem = ({ comment, depth = 0 }: CommentItemProps) => {
  const [showReplies, setShowReplies] = useState(depth < 1);
  const [replyText, setReplyText] = useState("");
  const [isReplying, setIsReplying] = useState(false);
  const [replies, setReplies] = useState<Comment[]>(comment.replies || []);

  const handleAddReply = () => {
    if (!replyText.trim()) return;

    const newReply: Comment = {
      id: `reply_${Date.now()}`,
      name: "You",
      text: replyText,
      replies: [],
    };

    setReplies([...replies, newReply]);
    setReplyText("");
    setIsReplying(false);
    console.log("Reply added:", newReply);
  };

  return (
    <div className={`${depth > 0 ? "ml-8 border-l-2 border-border pl-4" : ""}`}>
      <div className="flex gap-3 py-3">
        <div className="w-9 h-9 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-medium">{comment.name.charAt(0).toUpperCase()}</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium">{comment.name}</p>
          <p className="text-sm mt-1 break-words">{comment.text}</p>
          <div className="flex items-center gap-4 mt-2">
            <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              👍 Like
            </button>
            <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              👎
            </button>
            <button
              onClick={() => setIsReplying(!isReplying)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Reply
            </button>
          </div>

          {/* Reply Input */}
          {isReplying && (
            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Add a reply..."
                className="flex-1 px-3 py-1.5 text-sm border border-border rounded-md outline-none focus:border-blue-500"
                onKeyDown={(e) => e.key === "Enter" && handleAddReply()}
              />
              <button
                onClick={handleAddReply}
                className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
              >
                Reply
              </button>
              <button
                onClick={() => setIsReplying(false)}
                className="px-3 py-1.5 text-sm hover:bg-secondary rounded-md transition-colors"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Nested Replies - Recursive */}
      {replies.length > 0 && (
        <>
          <button
            onClick={() => setShowReplies(!showReplies)}
            className="ml-12 text-sm text-blue-600 hover:text-blue-700 mb-2"
          >
            {showReplies ? "▼ Hide" : "▶ View"} {replies.length} repl{replies.length > 1 ? "ies" : "y"}
          </button>
          {showReplies && (
            <div>
              {replies.map((reply) => (
                <CommentItem key={reply.id} comment={reply} depth={depth + 1} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

interface CommentsProps {
  videoId: string;
}

// Sample comments with nested replies for demo
const sampleComments: Comment[] = [
  {
    id: "1",
    name: "John Doe",
    text: "This is an amazing video! Really helped me understand the concept.",
    replies: [
      {
        id: "1-1",
        name: "Jane Smith",
        text: "I totally agree with you!",
        replies: [
          {
            id: "1-1-1",
            name: "Bob Wilson",
            text: "Same here, very informative content.",
          },
        ],
      },
      {
        id: "1-2",
        name: "Alice Brown",
        text: "Thanks for sharing your thoughts!",
      },
    ],
  },
  {
    id: "2",
    name: "Mike Johnson",
    text: "Can you make more videos like this? The explanation was crystal clear.",
    replies: [],
  },
  {
    id: "3",
    name: "Sarah Davis",
    text: "I've been looking for something like this for weeks. Finally found it!",
    replies: [
      {
        id: "3-1",
        name: "Tom Miller",
        text: "Glad it helped you! I felt the same way.",
      },
    ],
  },
];

const Comments = ({ videoId }: CommentsProps) => {
  const [comments, setComments] = useState<Comment[]>(sampleComments);
  const [newComment, setNewComment] = useState("");

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: `comment_${Date.now()}`,
      name: "You",
      text: newComment,
      replies: [],
    };

    setComments([comment, ...comments]);
    setNewComment("");
    console.log("Comment added:", comment, "for video:", videoId);
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-4">{comments.length} Comments</h3>

      {/* Add Comment */}
      <div className="flex gap-3 mb-6">
        <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-medium text-white">Y</span>
        </div>
        <div className="flex-1">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            className="w-full px-0 py-2 text-sm border-b border-border outline-none focus:border-foreground transition-colors bg-transparent"
            onKeyDown={(e) => e.key === "Enter" && handleAddComment()}
          />
          <div className="flex justify-end gap-2 mt-2">
            <button
              onClick={() => setNewComment("")}
              className="px-3 py-1.5 text-sm hover:bg-secondary rounded-full transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAddComment}
              disabled={!newComment.trim()}
              className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Comment
            </button>
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div className="divide-y divide-border">
        {comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
      </div>
    </div>
  );
};

export default Comments;
