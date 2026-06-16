'use client';

import React from 'react';
import ChatHeader from './ChatHeader';
import ChatMessages from './ChatMessages';
import ChatInput from './ChatInput';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ContactDetails {
  name: string;
  mobile: string;
  email: string;
  topic: string;
}

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
  inputMessage: string;
  setInputMessage: (message: string) => void;
  onSendMessage: () => void;
  showContactForm: boolean;
  contactDetails: ContactDetails;
  setContactDetails: (details: ContactDetails) => void;
  onFormSubmit: (e: React.FormEvent) => void;
}

const ChatWindow = ({
  messages,
  isLoading,
  inputMessage,
  setInputMessage,
  onSendMessage,
  showContactForm,
  contactDetails,
  setContactDetails,
  onFormSubmit,
}: ChatWindowProps) => {
  return (
    <div className="fixed bottom-28 right-6 w-80 h-96 bg-white rounded-lg shadow-2xl border z-50 flex flex-col animate-scale-in">
      <ChatHeader />
      <ChatMessages messages={messages} isLoading={isLoading} />
      {showContactForm ? (
        <div className="p-3 border-t flex-shrink-0">
          <p className="text-sm text-blue-600 font-medium mb-2">Please fill the form first</p>
          <form onSubmit={onFormSubmit} className="m-1">
            <div>
              <label htmlFor="name" className="block text-xs font-medium text-gray-700">
                Name *
              </label>
              <input
                id="name"
                type="text"
                placeholder="Enter your name"
                value={contactDetails.name}
                onChange={(e) => setContactDetails({ ...contactDetails, name: e.target.value })}
                className="mt-1 w-full p-1.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                required
              />
            </div>
            <div>
              <label htmlFor="mobile" className="block text-xs font-medium text-gray-700">
                Mobile Number
              </label>
              <input
                id="mobile"
                type="tel"
                placeholder="Enter your mobile number"
                value={contactDetails.mobile}
                onChange={(e) => setContactDetails({ ...contactDetails, mobile: e.target.value })}
                className="mt-1 w-full p-1.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-gray-700">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={contactDetails.email}
                onChange={(e) => setContactDetails({ ...contactDetails, email: e.target.value })}
                className="mt-1 w-full p-1.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
            <div>
              <label htmlFor="topic" className="block text-xs font-medium text-gray-700">
                Topic *
              </label>
              <input
                id="topic"
                type="text"
                placeholder="Enter your query topic"
                value={contactDetails.topic}
                onChange={(e) => setContactDetails({ ...contactDetails, topic: e.target.value })}
                className="mt-1 w-full p-1.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                required
              />
              <button
                type="submit"
                className="w-full bg-blue-500 text-white p-1.5 mt-1 rounded-lg hover:bg-blue-600 flex items-center justify-center text-sm"
                disabled={isLoading}
              >
                {isLoading ? (
                  <svg
                    className="animate-spin h-4 w-4 mr-2 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                ) : null}
                {isLoading ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <ChatInput
          inputMessage={inputMessage}
          setInputMessage={setInputMessage}
          onSendMessage={onSendMessage}
          isLoading={isLoading}
        />
      )}
    </div>
  );
};

export default ChatWindow;