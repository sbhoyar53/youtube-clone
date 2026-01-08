import { generateEmojiAvatar } from "../utils/helper";

interface ChatMessageProps {
  name: string;
  message: string;
}

export const ChatMessage = ({ name, message }: ChatMessageProps) => {
  const emoji = generateEmojiAvatar(name);

  return (
    <div className="flex items-center gap-2 p-2 hover:bg-secondary/50 rounded-lg transition-colors">
      <div className="w-8 h-8 rounded-full flex items-center justify-center bg-secondary text-sm">
        {emoji}
      </div>
      <span className="font-medium text-sm">{name}</span>
      <span className="text-sm">{message}</span>
    </div>
  );
};
