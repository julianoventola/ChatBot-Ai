import axios from 'axios';
import { useRef, useState } from 'react';
import TypingIndicator from './TypingIndicator';
import ChatMessages from './ChatMessages';
import ChatInput from './ChatInput';

type ChatFormData = {
  prompt: string;
};

type ChatResponse = {
  message: string;
  prompt: string;
};

type Message = {
  content: string;
  role: 'user' | 'bot';
};

function ChatBot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [errorBot, setErrorBot] = useState('');
  const conversationId = useRef(crypto.randomUUID());

  const onSubmit = async ({ prompt }: ChatFormData) => {
    try {
      setIsBotTyping(true);
      setMessages((prev) => [...prev, { content: prompt, role: 'user' }]);
      setErrorBot('');

      const { data } = await axios.post<ChatResponse>(
        'http://localhost:5000/api/chat',
        {
          prompt,
          conversationId: conversationId.current,
        }
      );
      setIsBotTyping(false);
      setMessages((prev) => [...prev, { content: data.message, role: 'bot' }]);
    } catch (error) {
      console.error('Error submitting form:', error);
      setErrorBot('Something went wrong, try again later');
      setIsBotTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-col flex-1 gap-2 mb-8 overflow-y-auto">
        <ChatMessages messages={messages} />
        {isBotTyping && <TypingIndicator />}
        {errorBot && (
          <p className="px-3 py-1 text-red-500 bg-gray-200 rounded-xl self-start">
            {errorBot}
          </p>
        )}
      </div>
      <ChatInput onSubmit={onSubmit} />
    </div>
  );
}

export default ChatBot;
