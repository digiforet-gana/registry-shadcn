import { PlusIcon } from 'lucide-react';
import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import { Kbd } from '../kbd/kbd';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip';

const CONTENT = '라이브러리에 추가';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Tooltip',
  importPath: '@/components/ui/tooltip',
  controls: {
    /* basic: Tooltip / TooltipContent / TooltipProvider의 props */
    side: {
      type: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      defaultValue: 'top',
    },
    sideOffset: {
      type: 'select',
      options: ['0', '4', '8', '16'],
      defaultValue: '0',
      unit: 'px',
    },
    align: {
      type: 'select',
      options: ['start', 'center', 'end'],
      defaultValue: 'center',
    },
    alignOffset: {
      type: 'select',
      options: ['-8', '0', '8', '16'],
      defaultValue: '0',
      unit: 'px',
    },
    delayDuration: {
      type: 'select',
      options: ['0', '300', '700'],
      defaultValue: '0',
      unit: 'ms',
    },
    defaultOpen: {
      type: 'boolean',
      defaultValue: false,
    },

    /* kbd: 툴팁 안 단축키 표시 예시 */
    kbd: {
      type: 'boolean',
      defaultValue: true,
      group: 'kbd',
    },
  },

  /* 툴팁은 글자가 없는 아이콘 버튼의 기능을 설명할 때 주로 사용 */
  render: ({ side, align, sideOffset, alignOffset, delayDuration, defaultOpen, kbd }) => (
    <TooltipProvider delayDuration={Number(delayDuration)}>
      {/* defaultOpen은 처음 렌더링될 때만 적용되므로 값이 바뀌면 key로 다시 마운트 */}
      <Tooltip key={String(defaultOpen)} defaultOpen={defaultOpen}>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon" aria-label={CONTENT}>
            <PlusIcon />
          </Button>
        </TooltipTrigger>
        <TooltipContent side={side} align={align} sideOffset={Number(sideOffset)} alignOffset={Number(alignOffset)}>
          <p>{CONTENT}</p>
          {kbd && <Kbd>A</Kbd>}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),

  code: ({ sideOffset, alignOffset, delayDuration, kbd }, formatProps) => {
    /* 숫자 prop은 직접 출력 (기본값 모두 0) */
    const delayAttr = delayDuration === '0' ? '' : ` delayDuration={${delayDuration}}`;
    const offsetAttrs = `${sideOffset === '0' ? '' : ` sideOffset={${sideOffset}}`}${alignOffset === '0' ? '' : ` alignOffset={${alignOffset}}`}`;

    return [
      `import { PlusIcon } from 'lucide-react';`,
      `import { Button } from '@/components/ui/button';`,
      ...(kbd ? [`import { Kbd } from '@/components/ui/kbd';`] : []),
      `import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';`,
      '',
      '/* TooltipProvider는 보통 앱 최상단에 한 번만 감싸서 사용 */',
      `<TooltipProvider${delayAttr}>`,
      `  <Tooltip${formatProps(['defaultOpen'])}>`,
      '    <TooltipTrigger asChild>',
      `      <Button variant="outline" size="icon" aria-label="${CONTENT}">`,
      '        <PlusIcon />',
      '      </Button>',
      '    </TooltipTrigger>',
      `    <TooltipContent${formatProps(['side', 'align'])}${offsetAttrs}>`,
      `      <p>${CONTENT}</p>`,
      ...(kbd ? ['      <Kbd>A</Kbd>'] : []),
      '    </TooltipContent>',
      '  </Tooltip>',
      '</TooltipProvider>',
    ].join('\n');
  },
});
