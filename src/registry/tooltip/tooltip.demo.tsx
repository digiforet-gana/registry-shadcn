import { PlusIcon } from 'lucide-react';
import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import { Kbd } from '../kbd/kbd';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Tooltip',
  importPath: '@/components/ui/tooltip',
  controls: {
    /* 트리거 기준으로 툴팁이 표시될 방향 (공간이 부족하면 반대쪽으로 자동 전환) */
    side: { type: 'select', options: ['top', 'right', 'bottom', 'left'], defaultValue: 'top' },
    /* side 방향 안에서 트리거 기준 정렬 위치 */
    align: { type: 'select', options: ['start', 'center', 'end'], defaultValue: 'center' },
    /* 트리거와 툴팁 사이 간격 (px) (shadcn 기본값 0) */
    sideOffset: { type: 'select', options: ['0', '4', '8', '16'], defaultValue: '0' },
    /* align 기준에서 정렬 방향으로 밀어내는 거리 (px, start / end 정렬에서 확인) */
    alignOffset: { type: 'select', options: ['-8', '0', '8', '16'], defaultValue: '0' },
    /* 마우스를 올린 뒤 툴팁이 열리기까지 대기 시간 (ms) (TooltipProvider prop, shadcn 기본값 0) */
    delayDuration: { type: 'select', options: ['0', '300', '700'], defaultValue: '0' },
    /* 처음 렌더링될 때 열린 상태 (상태를 직접 관리할 때는 open + onOpenChange 사용) */
    defaultOpen: { type: 'boolean', defaultValue: false },
    /* 단축키 표시 (TooltipContent 안의 Kbd는 툴팁 색에 맞춰 스타일 적용) */
    kbd: { type: 'boolean', defaultValue: false },
    content: { type: 'text', defaultValue: 'Add to library' },
  },

  /* 툴팁은 글자가 없는 아이콘 버튼의 기능을 설명할 때 주로 사용 */
  render: ({ side, align, sideOffset, alignOffset, delayDuration, defaultOpen, kbd, content }) => (
    <TooltipProvider delayDuration={Number(delayDuration)}>
      {/* defaultOpen은 처음 렌더링될 때만 적용되므로 값이 바뀌면 key로 다시 마운트 */}
      <Tooltip key={String(defaultOpen)} defaultOpen={defaultOpen}>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon" aria-label={content}>
            <PlusIcon />
          </Button>
        </TooltipTrigger>
        <TooltipContent side={side} align={align} sideOffset={Number(sideOffset)} alignOffset={Number(alignOffset)}>
          <p>{content}</p>
          {kbd && <Kbd>A</Kbd>}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),

  code: ({ sideOffset, alignOffset, delayDuration, kbd, content }, formatProps) => {
    /* 숫자 prop은 직접 출력 (기본값 모두 0) */
    const delayAttr = delayDuration === '0' ? '' : ` delayDuration={${delayDuration}}`;
    const offsetAttrs = `${sideOffset === '0' ? '' : ` sideOffset={${sideOffset}}`}${alignOffset === '0' ? '' : ` alignOffset={${alignOffset}}`}`;

    return [
      `import { PlusIcon } from 'lucide-react';`,
      `import { Button } from '@/components/ui/button';`,
      ...(kbd ? [`import { Kbd } from '@/components/ui/kbd';`] : []),
      `import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';`,
      '',
      '{/* TooltipProvider는 보통 앱 최상단에 한 번만 감싸서 사용 */}',
      `<TooltipProvider${delayAttr}>`,
      `  <Tooltip${formatProps(['defaultOpen'])}>`,
      '    <TooltipTrigger asChild>',
      `      <Button variant="outline" size="icon" aria-label="${content}">`,
      '        <PlusIcon />',
      '      </Button>',
      '    </TooltipTrigger>',
      `    <TooltipContent${formatProps(['side', 'align'])}${offsetAttrs}>`,
      `      <p>${content}</p>`,
      ...(kbd ? ['      <Kbd>A</Kbd>'] : []),
      '    </TooltipContent>',
      '  </Tooltip>',
      '</TooltipProvider>',
    ].join('\n');
  },
});
