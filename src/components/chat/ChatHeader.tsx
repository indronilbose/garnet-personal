'use client';

import React from 'react';
import { Bot } from "lucide-react";

const ChatHeader = () => {
  return (
    <div className="bg-blue-600 text-white p-4 rounded-t-lg flex items-center gap-2">
      <Bot className="w-5 h-5" />
      <h3 className="font-semibold">AI Assistant</h3>
      <div className="ml-auto w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
    </div>
  );
};

export default ChatHeader;
