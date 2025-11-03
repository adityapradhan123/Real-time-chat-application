import React, { useEffect, useRef } from "react";
import { useChatStrore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import ChatHeader from "./ChatHeader";
import Messageinput from "./Messageinput";
import MessageSkeleton from "../components/skeletons/MessageSkeleton";
import { formatMessageTime } from "../lib/utils";

const ChatContainer = () => {
  const { messages, getMessages, isMessagesLoading, selectedUser,subscribeToMessage,unsubscribeToMessage } = useChatStrore();
  const { authUser } = useAuthStore();
  
  const messagesEndRef = useRef(null); // ✅ Add this ref

  useEffect(() => {
    getMessages(selectedUser._id);
    subscribeToMessage();

    return () => unsubscribeToMessage();
  }, [selectedUser._id, getMessages, subscribeToMessage, unsubscribeToMessage]);

  // ✅ Scroll to bottom whenever messages change
  useEffect(() => {
    if (messagesEndRef.current || messages) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]); // Runs whenever `messages` updates

  if (isMessagesLoading) {
    return (
      <div className="flex-1 flex flex-col overflow-auto">
        <ChatHeader />
        <MessageSkeleton />
        <Messageinput />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-auto">
      <ChatHeader />
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {messages.length > 0 ? (
          messages.map((message) => (
            <div
              key={message._id}
              className={`chat ${message.senderId === authUser._id ? "chat-end" : "chat-start"}`}
            >
              <div className="chat-image avatar">
                <div className="size-10 rounded-full border">
                  <img
                    src={message.senderId === authUser._id ? authUser.profilePic || "/avtar.png" : selectedUser.profilePic || "/avtar.png"}
                    alt="profile pic"
                  />
                </div>
              </div>
              <div className="chat-header mb-1">
                <time className="text-xs opacity-50 ml-1">{formatMessageTime(message.createdAt)}</time>
              </div>
              <div className="chat-bubble flex flex-col">
                {message.image && <img src={message.image} alt="Attachment" className="sm:max-w-[200px] rounded-md mb-2" />}
                {message.text && <p>{message.text}</p>}
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">No messages found</p>
        )}
        <div ref={messagesEndRef} /> {/* ✅ This is the auto-scroll anchor */}
      </div>
      <Messageinput />
    </div>
  );
};

export default ChatContainer;
