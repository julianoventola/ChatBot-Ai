import axios from 'axios';
import ReactMD from 'react-markdown';
import { useForm } from 'react-hook-form';
import { FaArrowUp } from 'react-icons/fa';
import { Button } from './ui/button';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

type FormData = {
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
  const { register, handleSubmit, reset, formState } = useForm<FormData>();
  const lastMessageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    lastMessageRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const onKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(onSubmit)();
    }
  };

  const onSubmit = async ({ prompt }: FormData) => {
    try {
      setIsBotTyping(true);
      setMessages((prev) => [...prev, { content: prompt, role: 'user' }]);
      setErrorBot('');
      reset({ prompt: '' });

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

  const onCopyMessage = (e: React.ClipboardEvent<HTMLParagraphElement>) => {
    const selection = window.getSelection()?.toString().trim();
    if (selection) {
      e.preventDefault();
      e.clipboardData.setData('text/plain', selection);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-col flex-1 gap-2 mb-8 overflow-y-auto">
        {messages.map((message, index) => (
          <div
            onCopy={onCopyMessage}
            className={`px-3 py-1 rounded-xl ${
              message.role === 'user'
                ? 'bg-blue-600 text-white self-end ml-8 mr-2'
                : 'bg-gray-200 text-black self-start ml-2 mr-8'
            }`}
            key={index}
            ref={index === messages.length - 1 ? lastMessageRef : null}
          >
            <ReactMD>{message.content}</ReactMD>
          </div>
        ))}
        {isBotTyping && (
          <div className="flex gap-1 px-3 py-3 bg-gray-200 rounded-xl self-start">
            <div className="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse [animation-delay:0.2s]"></div>
            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse [animation-delay:0.4s]"></div>
          </div>
        )}
        {errorBot && (
          <p className="px-3 py-1 text-red-500 bg-gray-200 rounded-xl self-start">
            {errorBot}
          </p>
        )}
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        onKeyDown={onKeyDown}
        className="flex gap-2 items-end border-2 p-4 rounded-3xl"
      >
        <textarea
          {...register('prompt', {
            required: true,
            validate: (data) => {
              return data.trim().length > 0 && data.length > 4;
            },
          })}
          autoFocus
          className="w-full h-20 border-0 focus:outline-0 resize-none"
          placeholder="Ask anything"
          maxLength={1000}
        />
        <Button
          disabled={!formState.isValid && !isBotTyping}
          className="rounded-full w-9 h-9 self-start"
        >
          <FaArrowUp />
        </Button>
      </form>
    </div>
  );
}

export default ChatBot;
