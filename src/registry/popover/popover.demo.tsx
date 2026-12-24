import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from './popover';

const TITLE = '크기 설정';
const DESCRIPTION = '레이어의 크기를 설정합니다.';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Popover',
  importPath: '@/components/ui/popover',
  controls: {
    side: {
      type: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      defaultValue: 'bottom',
    },
    sideOffset: {
      type: 'select',
      options: ['0', '4', '8', '16'],
      defaultValue: '4',
      unit: 'px',
    },
    align: {
      type: 'select',
      options: ['start', 'center', 'end'],
      defaultValue: 'center',
    },
    alignOffset: {
      type: 'select',
      options: ['-8', '-4', '0', '4', '8'],
      defaultValue: '0',
      unit: 'px',
    },
    defaultOpen: { type: 'boolean', defaultValue: false },
    modal: {
      type: 'boolean',
      defaultValue: false,
    },

    /* content: 팝오버 안에 넣는 예시 구성 */
    title: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    description: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
  },

  /* defaultOpen은 처음 한 번만 적용되므로 값이 바뀌면 다시 마운트 */
  render: ({ side, align, sideOffset, alignOffset, modal, defaultOpen, title, description }) => (
    <Popover key={String(defaultOpen)} modal={modal} defaultOpen={defaultOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline">팝오버 열기</Button>
      </PopoverTrigger>
      <PopoverContent side={side} align={align} sideOffset={Number(sideOffset)} alignOffset={Number(alignOffset)}>
        {(title || description) && (
          <PopoverHeader>
            {title && <PopoverTitle>{TITLE}</PopoverTitle>}
            {description && <PopoverDescription>{DESCRIPTION}</PopoverDescription>}
          </PopoverHeader>
        )}
      </PopoverContent>
    </Popover>
  ),

  code: ({ sideOffset, alignOffset, title, description }, formatProps) => {
    /* sideOffset / alignOffset은 숫자이므로 중괄호로 표시 (기본값이면 생략) */
    const sideOffsetAttr = sideOffset === '4' ? '' : ` sideOffset={${sideOffset}}`;
    const alignOffsetAttr = alignOffset === '0' ? '' : ` alignOffset={${alignOffset}}`;

    const hasHeader = title || description;

    return [
      `import { Button } from '@/components/ui/button';`,
      `import {`,
      `  Popover,`,
      `  PopoverContent,`,
      ...(description ? ['  PopoverDescription,'] : []),
      ...(hasHeader ? ['  PopoverHeader,'] : []),
      ...(title ? ['  PopoverTitle,'] : []),
      `  PopoverTrigger,`,
      `} from '@/components/ui/popover';`,
      '',
      `<Popover${formatProps(['modal', 'defaultOpen'])}>`,
      '  <PopoverTrigger asChild>',
      '    <Button variant="outline">팝오버 열기</Button>',
      '  </PopoverTrigger>',
      `  <PopoverContent${formatProps(['side', 'align'])}${sideOffsetAttr}${alignOffsetAttr}>`,
      ...(hasHeader ? ['    <PopoverHeader>'] : []),
      ...(title ? [`      <PopoverTitle>${TITLE}</PopoverTitle>`] : []),
      ...(description ? [`      <PopoverDescription>${DESCRIPTION}</PopoverDescription>`] : []),
      ...(hasHeader ? ['    </PopoverHeader>'] : []),
      '  </PopoverContent>',
      '</Popover>',
    ].join('\n');
  },
});
