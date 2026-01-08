import type { commentdata } from "../types/commentInterface";

interface CommentProps {
  data: commentdata;
}

export const Comment = ({ data }: CommentProps) => {
  const { name, text } = data;

  return (
    <div className="flex items-start gap-3 my-2 bg-secondary/50 p-3 rounded-lg">
      <div className="w-10 h-10 flex items-center justify-center bg-secondary rounded-full text-lg flex-shrink-0">
        👤
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <p className="font-semibold text-sm">{name}</p>
        <p className="text-muted-foreground text-sm mt-0.5">{text}</p>
        
        {/* Actions */}
        <div className="flex gap-4 text-xs text-muted-foreground mt-2">
          <button className="hover:text-blue-600 transition-colors">👍 Like</button>
          <button className="hover:text-blue-600 transition-colors">Reply</button>
        </div>
      </div>
    </div>
  );
};
