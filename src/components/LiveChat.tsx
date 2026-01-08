import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { v4 as uuidv4 } from "uuid";
import { ChatMessage } from "./ChatMessage";
import { addMessage } from "../store/chatSlice";
import type { AppDispatch, RootState } from "../store/store";
import { generateRandomName, generateRandomString } from "../utils/helper";

export const LiveChat = () => {
  const [liveMessage, setLiveMessage] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const chatMessages = useSelector((state: RootState) => state.chat.messages);

  useEffect(() => {
    // API Polling - simulates live chat messages
    const interval = setInterval(() => {
      console.log("API polling - adding new message");
      dispatch(
        addMessage({
          id: uuidv4(),
          name: generateRandomName(),
          message: generateRandomString(20) + "👍",
          timestamp: Date.now(),
        })
      );
    }, 1500);

    return () => clearInterval(interval);
  }, [dispatch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!liveMessage.trim()) return;
    
    dispatch(
      addMessage({
        id: uuidv4(),
        name: "You",
        message: liveMessage,
        timestamp: Date.now(),
      })
    );
    setLiveMessage("");
  };

  return (
    <div className="border border-border rounded-lg overflow-hidden bg-background">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border flex items-center gap-2">
        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        <span className="font-medium text-sm">Live Chat</span>
      </div>

      {/* Messages - reverse flex for auto-scroll effect */}
      <div className="h-[400px] overflow-y-auto flex flex-col-reverse p-2">
        {chatMessages.map((msg) => (
          <ChatMessage key={msg.id} name={msg.name} message={msg.message} />
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 p-3 bg-secondary/50 border-t border-border"
      >
        <input
          type="text"
          value={liveMessage}
          onChange={(e) => setLiveMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 rounded-full border border-border bg-background focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
        />
        <button
          type="submit"
          className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M14.752 11.168l-9.193-5.296A1 1 0 004 6.8v10.4a1 1 0 001.559.832l9.193-5.296a1 1 0 000-1.664z"
            />
          </svg>
        </button>
      </form>
    </div>
  );
};
