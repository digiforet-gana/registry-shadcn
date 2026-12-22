import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from './popover';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Popover',
  importPath: '@/components/ui/popover',
  controls: {
    /* 트리거 기준으로 팝오버가 표시될 방향 (공간이 부족하면 반대쪽으로 자동 전환) */
    side: { type: 'select', options: ['top', 'right', 'bottom', 'left'], defaultValue: 'bottom' },
    /* side 방향에 수직인 축 기준 정렬 (예: side가 bottom이면 좌측, 가운데, 우측 정렬) */
    align: { type: 'select', options: ['start', 'center', 'end'], defaultValue: 'center' },
    /* 트리거와 팝오버 사이 간격 (px, 기본값 4) */
    sideOffset: { type: 'select', options: ['0', '4', '8', '16'], defaultValue: '4' },
    /* align 방향으로 이동할 거리 (px, 기본값 0, align이 center이면 효과 없음) */
    alignOffset: { type: 'select', options: ['-8', '-4', '0', '4', '8'], defaultValue: '0' },
    /* true: 열려 있는 동안 바깥 요소와 상호작용 차단 (스크롤 잠금, 포커스 가둠) */
    modal: { type: 'boolean', defaultValue: false },
    /* 처음부터 열린 상태로 표시 */
    defaultOpen: { type: 'boolean', defaultValue: false },
    title: { type: 'text', defaultValue: 'Popover Title' },
    description: { type: 'text', defaultValue: 'Popover Description' },
  },

  /* defaultOpen은 처음 한 번만 적용되므로 값이 바뀌면 다시 마운트 */
  render: ({ side, align, sideOffset, alignOffset, modal, defaultOpen, title, description }) => (
    <Popover key={String(defaultOpen)} modal={modal} defaultOpen={defaultOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline">Open Popover</Button>
      </PopoverTrigger>
      <PopoverContent side={side} align={align} sideOffset={Number(sideOffset)} alignOffset={Number(alignOffset)}>
        <PopoverHeader>
          <PopoverTitle>{title}</PopoverTitle>
          <PopoverDescription>{description}</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),

  code: ({ sideOffset, alignOffset, title, description }, formatProps) => {
    /* sideOffset / alignOffset은 숫자이므로 중괄호로 표시 (기본값이면 생략) */
    const sideOffsetAttr = sideOffset === '4' ? '' : ` sideOffset={${sideOffset}}`;
    const alignOffsetAttr = alignOffset === '0' ? '' : ` alignOffset={${alignOffset}}`;

    return [
      `import { Button } from '@/components/ui/button';`,
      `import {`,
      `  Popover,`,
      `  PopoverContent,`,
      `  PopoverDescription,`,
      `  PopoverHeader,`,
      `  PopoverTitle,`,
      `  PopoverTrigger,`,
      `} from '@/components/ui/popover';`,
      '',
      `<Popover${formatProps(['modal', 'defaultOpen'])}>`,
      '  <PopoverTrigger asChild>',
      '    <Button variant="outline">Open Popover</Button>',
      '  </PopoverTrigger>',
      `  <PopoverContent${formatProps(['side', 'align'])}${sideOffsetAttr}${alignOffsetAttr}>`,
      '    <PopoverHeader>',
      `      <PopoverTitle>${title}</PopoverTitle>`,
      `      <PopoverDescription>${description}</PopoverDescription>`,
      '    </PopoverHeader>',
      '  </PopoverContent>',
      '</Popover>',
    ].join('\n');
  },
});
