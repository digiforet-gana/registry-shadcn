import { MinusIcon, PlusIcon } from 'lucide-react';
import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from './drawer';

const TITLE = '목표 설정';
const DESCRIPTION = '하루 활동 목표를 설정하세요.';

/* 본문 예시: 줄이기 / 늘리기 버튼 사이에 목표 값 표시 */
const BODY = [
  '<div className="flex items-center justify-center gap-2 p-4">',
  '  <Button',
  '    variant="outline"',
  '    size="icon"',
  '    className="size-8 shrink-0 rounded-full"',
  '    onClick={() => {}}',
  '    aria-label="줄이기"',
  '  >',
  '    <MinusIcon />',
  '  </Button>',
  '  <div className="flex-1 text-center">',
  '    <div className="text-7xl font-bold tracking-tighter">350</div>',
  '    <div className="text-[0.70rem] text-muted-foreground uppercase">칼로리/일</div>',
  '  </div>',
  '  <Button',
  '    variant="outline"',
  '    size="icon"',
  '    className="size-8 shrink-0 rounded-full"',
  '    onClick={() => {}}',
  '    aria-label="늘리기"',
  '  >',
  '    <PlusIcon />',
  '  </Button>',
  '</div>',
];

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Drawer',
  importPath: '@/components/ui/drawer',
  controls: {
    /* basic: Drawer 자체의 props */
    direction: {
      type: 'select',
      options: ['bottom', 'top', 'right', 'left'],
      defaultValue: 'bottom',
    },
    defaultOpen: { type: 'boolean', defaultValue: false },
    modal: {
      type: 'boolean',
      defaultValue: true,
    },

    /* content: 서랍 안에 넣는 예시 구성 (제목은 접근성을 위해 필수이므로 항상 표시) */
    description: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    body: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    footer: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    cancel: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
      disabled: { when: (values) => values.footer !== true },
    },
  },

  render: ({ direction, defaultOpen, modal, description, body, footer, cancel }) => (
    /* direction / defaultOpen / modal은 처음 렌더링될 때의 값으로 동작하므로 key로 다시 생성 */
    <Drawer key={`${direction}-${defaultOpen}-${modal}`} direction={direction} defaultOpen={defaultOpen} modal={modal}>
      <DrawerTrigger asChild>
        <Button variant="outline">드로어 열기</Button>
      </DrawerTrigger>
      <DrawerContent {...(description ? {} : { 'aria-describedby': undefined })}>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>{TITLE}</DrawerTitle>
            {description && <DrawerDescription>{DESCRIPTION}</DrawerDescription>}
          </DrawerHeader>
          {body && (
            <div className="flex items-center justify-center gap-2 p-4">
              <Button
                variant="outline"
                size="icon"
                className="size-8 shrink-0 rounded-full"
                onClick={() => {}}
                aria-label="줄이기"
              >
                <MinusIcon />
              </Button>
              <div className="flex-1 text-center">
                <div className="text-7xl font-bold tracking-tighter">350</div>
                <div className="text-[0.70rem] text-muted-foreground uppercase">칼로리/일</div>
              </div>
              <Button
                variant="outline"
                size="icon"
                className="size-8 shrink-0 rounded-full"
                onClick={() => {}}
                aria-label="늘리기"
              >
                <PlusIcon />
              </Button>
            </div>
          )}
          {footer && (
            <DrawerFooter>
              <Button onClick={() => {}}>저장</Button>
              {cancel && (
                <DrawerClose asChild>
                  <Button variant="outline">취소</Button>
                </DrawerClose>
              )}
            </DrawerFooter>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  ),

  code: ({ description, body, footer, cancel }, formatProps) => {
    const hasCancel = footer && cancel;
    const components = [
      'Drawer',
      ...(hasCancel ? ['DrawerClose'] : []),
      'DrawerContent',
      ...(description ? ['DrawerDescription'] : []),
      ...(footer ? ['DrawerFooter'] : []),
      'DrawerHeader',
      'DrawerTitle',
      'DrawerTrigger',
    ];

    return [
      ...(body ? [`import { MinusIcon, PlusIcon } from 'lucide-react';`] : []),
      `import { Button } from '@/components/ui/button';`,
      `import {`,
      ...components.map((name) => `  ${name},`),
      `} from '@/components/ui/drawer';`,
      '',
      `<Drawer${formatProps(['direction', 'defaultOpen', 'modal'])}>`,
      '  <DrawerTrigger asChild>',
      '    <Button variant="outline">드로어 열기</Button>',
      '  </DrawerTrigger>',
      /* 설명이 없으면 aria-describedby={undefined}로 경고 방지 */
      `  <DrawerContent${description ? '' : ' aria-describedby={undefined}'}>`,
      '    <div className="mx-auto w-full max-w-sm">',
      '      <DrawerHeader>',
      `        <DrawerTitle>${TITLE}</DrawerTitle>`,
      ...(description ? [`        <DrawerDescription>${DESCRIPTION}</DrawerDescription>`] : []),
      '      </DrawerHeader>',
      ...(body ? BODY.map((line) => `      ${line}`) : []),
      ...(footer
        ? [
            '      <DrawerFooter>',
            '        <Button onClick={() => {}}>저장</Button>',
            ...(hasCancel
              ? [
                  '        <DrawerClose asChild>',
                  '          <Button variant="outline">취소</Button>',
                  '        </DrawerClose>',
                ]
              : []),
            '      </DrawerFooter>',
          ]
        : []),
      '    </div>',
      '  </DrawerContent>',
      '</Drawer>',
    ].join('\n');
  },
});
