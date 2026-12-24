import { type FormEvent, useState } from 'react';
import { definePlayground } from '@/lib/playground';
import { cn } from '@/lib/utils';
import { Button } from '../button/button';
import { Input } from '../input/input';
import { Chat, ChatHeader, ChatInput, ChatMessages } from './chat';

/* 메시지 3개 (longMessages인 경우 메시지 목록 스크롤 확인용으로 30개, 홀수는 상대방 / 짝수는 내 메시지) */
const createMessages = (length: number) =>
  Array.from({ length }, (_, index) => ({ text: `Message ${index + 1}`, mine: index % 2 === 1 }));

const ChatDemo = ({ longMessages, header, input }: { longMessages: boolean; header: boolean; input: boolean }) => {
  /* 전송한 메시지 (기본 메시지 뒤에 추가) */
  const [sentMessages, setSentMessages] = useState<string[]>([]);
  const [text, setText] = useState('');

  const messages = [
    ...createMessages(longMessages ? 30 : 3),
    ...sentMessages.map((message) => ({ text: message, mine: true })),
  ];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!text.trim()) return;

    setSentMessages((prev) => [...prev, text]);
    setText('');
  };

  return (
    <Chat className="h-120 w-full max-w-md rounded-lg border">
      {header && <ChatHeader className="border-b p-4 text-center">Header</ChatHeader>}

      <ChatMessages>
        <div className="flex flex-col gap-2 p-4">
          {messages.map((message, index) => (
            <p
              key={index}
              className={cn(
                'max-w-[70%] rounded-lg px-3 py-2 text-sm',
                message.mine ? 'self-end bg-primary text-primary-foreground' : 'self-start bg-muted',
              )}
            >
              {message.text}
            </p>
          ))}
        </div>
      </ChatMessages>

      {input && (
        <ChatInput className="border-t">
          <form onSubmit={handleSubmit} className="flex gap-2 p-4">
            <Input value={text} onChange={(event) => setText(event.target.value)} placeholder="메시지를 입력하세요." />
            <Button type="submit">전송</Button>
          </form>
        </ChatInput>
      )}
    </Chat>
  );
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Chat',
  importPath: '@/components/ui/chat',
  controls: {
    /* layout: 위 / 아래 고정 영역 (ChatHeader, ChatInput) */
    header: {
      type: 'boolean',
      defaultValue: true,
      group: 'layout',
    },
    input: {
      type: 'boolean',
      defaultValue: true,
      group: 'layout',
    },
    /* content: 스크롤 동작을 확인하기 위한 예시 내용 (컴포넌트의 prop 아님) */
    longMessages: {
      type: 'boolean',
      defaultValue: false,
      group: 'content',
    },
  },
  render: (props) => <ChatDemo {...props} />,
  code: ({ longMessages, header, input }) => `${
    input
      ? `import { type FormEvent, useState } from 'react';
`
      : ''
  }import { cn } from 'cn';
${
  input
    ? `import { Button } from '@/components/ui/button';
`
    : ''
}import { Chat, ${header ? 'ChatHeader, ' : ''}${input ? 'ChatInput, ' : ''}ChatMessages } from '@/components/ui/chat';
${
  input
    ? `import { Input } from '@/components/ui/input';
`
    : ''
}
type Message = { id: number; text: string; mine: boolean };

/* 메시지는 오래된 메시지 → 최신 메시지 순서 (홀수는 상대방 / 짝수는 내 메시지) */
const INITIAL_MESSAGES: Message[] = Array.from({ length: ${longMessages ? 30 : 3} }, (_, index) => ({
  id: index + 1,
  text: \`Message \${index + 1}\`,
  mine: index % 2 === 1,
}));

export const ChatPanel = () => {
${
  input
    ? `  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [text, setText] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!text.trim()) return;

    setMessages((prev) => [...prev, { id: Date.now(), text, mine: true }]);
    setText('');
  };

`
    : ''
}  return (
    /*
     * 높이는 className으로 지정
     * 화면 전체를 채팅 화면으로 사용하는 경우 높이 대신 fitVisualViewport 지정 (모바일 키보드가 올라와도 입력 영역이 가려지지 않음)
     * 이 경우 index.html의 viewport meta에 viewport-fit=cover, interactive-widget=resizes-content 추가 권장
     */
    <Chat className="h-120 w-full max-w-md rounded-lg border">
      ${
        header
          ? `<ChatHeader className="border-b p-4 text-center">Header</ChatHeader>

      `
          : ''
      }{/* 처음부터 맨 아래(최신 메시지)에서 시작 */}
      <ChatMessages>
        <div className="flex flex-col gap-2 p-4">
          {${input ? 'messages' : 'INITIAL_MESSAGES'}.map((message) => (
            <p
              key={message.id}
              className={cn(
                'max-w-[70%] rounded-lg px-3 py-2 text-sm',
                message.mine ? 'self-end bg-primary text-primary-foreground' : 'self-start bg-muted',
              )}
            >
              {message.text}
            </p>
          ))}
        </div>
      </ChatMessages>${
        input
          ? `

      {/* 높이, 여백은 안쪽 요소에 지정 */}
      <ChatInput className="border-t">
        <form onSubmit={handleSubmit} className="flex gap-2 p-4">
          <Input value={text} onChange={(event) => setText(event.target.value)} placeholder="메시지를 입력하세요." />
          <Button type="submit">전송</Button>
        </form>
      </ChatInput>`
          : ''
      }
    </Chat>
  );
};`,
});
