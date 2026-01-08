import { useForm } from 'react-hook-form';
import { FaArrowUp } from 'react-icons/fa';
import { Button } from '../ui/button';
import { type KeyboardEvent } from 'react';

type ChatFormData = {
  prompt: string;
};

type Props = {
  onSubmit: (data: ChatFormData) => void;
};

function ChatInput({ onSubmit }: Props) {
  const { register, handleSubmit, reset, formState } = useForm<ChatFormData>();

  const onKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const submit = handleSubmit((data) => {
    reset({ prompt: '' });
    onSubmit(data);
  });

  return (
    <>
      <form
        onSubmit={submit}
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
          disabled={!formState.isValid}
          className="rounded-full w-9 h-9 self-start"
        >
          <FaArrowUp />
        </Button>
      </form>
    </>
  );
}

export default ChatInput;
