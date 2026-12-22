import { type ComponentProps, useEffect, useRef } from 'react';
import { cn } from 'cn';

/*
 * 헤더 + 메시지 목록 + 입력 영역으로 구성된 채팅 화면 (상담 패널, 고객센터, 채팅 페이지 등)
 * - 메시지 목록은 맨 아래(최신 메시지)부터 표시되고, 메시지가 추가되어도 아래쪽 기준으로 위치 유지
 * - 화면 전체를 채팅 화면으로 사용하는 경우, 모바일에서 키보드가 올라와도 입력 영역이 가려지지 않도록 처리 가능 (fitVisualViewport)
 * - 높이, 테두리, 배경, 여백 등 내부 구성은 각 영역의 className과 children으로 직접 작성
 */

/*
 * 높이는 className으로 지정 (예: h-150, h-[calc(100svh-var(--layout-header-height))])
 * fitVisualViewport : 키보드 등을 제외한 실제로 보이는 화면(visualViewport) 크기에 맞춤 (기본값 false)
 * - 화면 전체를 채팅 화면으로 사용하는 경우 true로 지정 (높이 지정 불필요)
 * - Android Chrome은 index.html의 viewport meta에 interactive-widget=resizes-content를 추가하면 더 안정적으로 동작
 */
export const Chat = ({
  fitVisualViewport = false,
  className,
  ref,
  ...props
}: ComponentProps<'div'> & { fitVisualViewport?: boolean }) => {
  const chatRef = useRef<HTMLDivElement | null>(null);

  /* 키보드가 열리고 닫힐 때마다 보이는 화면의 높이와 위치를 CSS 변수로 전달 */
  useEffect(() => {
    const chat = chatRef.current;
    const viewport = window.visualViewport;
    if (!fitVisualViewport || !chat || !viewport) return;

    const update = () => {
      chat.style.setProperty('--chat-height', `${viewport.height}px`);
      chat.style.setProperty('--chat-offset', `${viewport.offsetTop}px`);
    };
    update();

    viewport.addEventListener('resize', update);
    viewport.addEventListener('scroll', update);

    return () => {
      viewport.removeEventListener('resize', update);
      viewport.removeEventListener('scroll', update);
      chat.style.removeProperty('--chat-height');
      chat.style.removeProperty('--chat-offset');
    };
  }, [fitVisualViewport]);

  /* 측정용 ref와 사용하는 쪽에서 전달한 ref를 함께 연결 */
  const setRef = (node: HTMLDivElement | null) => {
    chatRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  };

  return (
    <div
      ref={setRef}
      data-slot="chat"
      className={cn(
        'flex flex-col overflow-hidden',
        fitVisualViewport && 'h-(--chat-height,100dvh) translate-y-(--chat-offset,0px)',
        className,
      )}
      {...props}
    />
  );
};

export const ChatHeader = ({ className, ...props }: ComponentProps<'header'>) => {
  return <header data-slot="chat-header" className={cn('shrink-0', className)} {...props} />;
};

/*
 * 메시지 목록 (남은 높이를 채우고 안에서만 스크롤)
 * - flex-col-reverse로 처음부터 맨 아래에서 시작하고, 메시지가 추가되어도 아래쪽 기준으로 위치 유지
 * - 메시지는 children에 시간순(오래된 메시지 → 최신 메시지)으로 작성 (메시지가 적으면 아래쪽에 모여서 표시)
 * - className은 스크롤 영역에 적용되므로, 메시지 간격 등은 children에 직접 지정
 */
export const ChatMessages = ({ className, children, ...props }: ComponentProps<'div'>) => {
  return (
    <div
      role="log"
      data-slot="chat-messages"
      className={cn('flex min-h-0 flex-1 flex-col-reverse overflow-y-auto overscroll-contain', className)}
      {...props}
    >
      <div>{children}</div>
    </div>
  );
};

/*
 * 하단 입력 영역
 * - 아이폰 홈 인디케이터 영역만큼 하단 여백 적용 (index.html의 viewport meta에 viewport-fit=cover 필요)
 * - 높이, 여백은 이 요소가 아닌 안쪽 요소에 지정 (py-* 등을 지정하면 안전 영역 여백이 덮어씌워짐)
 */
export const ChatInput = ({ className, ...props }: ComponentProps<'div'>) => {
  return (
    <div data-slot="chat-input" className={cn('shrink-0 pb-[env(safe-area-inset-bottom)]', className)} {...props} />
  );
};
