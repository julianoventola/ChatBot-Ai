import { useEffect, useRef } from 'react';
import ReactMD from 'react-markdown';

type Message = {
  content: string;
  role: 'user' | 'bot';
};

type Props = {
  messages: Message[];
};

function ChatMessages({ messages }: Props) {
  const lastMessageRef = useRef<HTMLDivElement | null>(null);
  const onCopyMessage = (e: React.ClipboardEvent<HTMLParagraphElement>) => {
    const selection = window.getSelection()?.toString().trim();
    if (selection) {
      e.preventDefault();
      e.clipboardData.setData('text/plain', selection);
    }
  };

  useEffect(() => {
    lastMessageRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <>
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
    </>
  );
}

export default ChatMessages;
