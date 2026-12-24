import { useState } from 'react';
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

type PreviewProps = {
  direction: 'bottom' | 'top' | 'right' | 'left';
  defaultOpen: boolean;
  modal: boolean;
  dismissible: boolean;
  closeThreshold: string;
  description: boolean;
  body: boolean;
  footer: boolean;
  cancel: boolean;
};

/* dismissible을 껐을 때 열림 상태를 직접 관리하기 위한 미리보기 컴포넌트 */
const DrawerPreview = ({
  direction,
  defaultOpen,
  modal,
  dismissible,
  closeThreshold,
  description,
  body,
  footer,
  cancel,
}: PreviewProps) => {
  const [open, setOpen] = useState(defaultOpen);
  /* dismissible을 끄면 DrawerClose로도 닫히지 않으므로, 직접 닫을 취소 버튼이 있을 때만 끔 */
  const canDismiss = dismissible || !footer || !cancel;
  const openProps = canDismiss ? { defaultOpen } : { dismissible: false, open, onOpenChange: setOpen };

  return (
    <Drawer direction={direction} modal={modal} closeThreshold={Number(closeThreshold)} {...openProps}>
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
              {cancel &&
                (canDismiss ? (
                  <DrawerClose asChild>
                    <Button variant="outline">취소</Button>
                  </DrawerClose>
                ) : (
                  <Button variant="outline" onClick={() => setOpen(false)}>
                    취소
                  </Button>
                ))}
            </DrawerFooter>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
};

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
    /* 끄면 끌기 / 바깥 클릭 / Esc / DrawerClose로 닫히지 않으므로 직접 닫을 취소 버튼이 필요 */
    dismissible: {
      type: 'boolean',
      defaultValue: true,
      disabled: { when: (values) => values.footer !== true || values.cancel !== true },
    },
    /* 서랍 크기 대비 끌어야 하는 비율 (빠르게 밀면 이 값과 상관없이 닫힘) */
    closeThreshold: {
      type: 'select',
      options: ['0.25', '0.5', '0.75'],
      defaultValue: '0.25',
      unit: '비율',
      disabled: {
        when: (values) => values.dismissible !== true && values.footer === true && values.cancel === true,
      },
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

  render: (props) => (
    /* direction / defaultOpen / modal은 처음 렌더링될 때의 값으로 동작하므로 key로 다시 생성 */
    <DrawerPreview key={`${props.direction}-${props.defaultOpen}-${props.modal}-${props.dismissible}`} {...props} />
  ),

  code: ({ defaultOpen, dismissible, closeThreshold, description, body, footer, cancel }, formatProps) => {
    const hasCancel = footer && cancel;
    const canDismiss = dismissible || !hasCancel;
    /* closeThreshold는 숫자 prop이므로 직접 출력 */
    const drawerProps = canDismiss
      ? `${formatProps(['direction', 'defaultOpen', 'modal'])}${closeThreshold === '0.25' ? '' : ` closeThreshold={${closeThreshold}}`}`
      : ` open={open} onOpenChange={setOpen}${formatProps(['direction', 'modal'])} dismissible={false}`;
    const components = [
      'Drawer',
      ...(hasCancel && canDismiss ? ['DrawerClose'] : []),
      'DrawerContent',
      ...(description ? ['DrawerDescription'] : []),
      ...(footer ? ['DrawerFooter'] : []),
      'DrawerHeader',
      'DrawerTitle',
      'DrawerTrigger',
    ];

    const imports = [
      ...(canDismiss ? [] : [`import { useState } from 'react';`]),
      ...(body ? [`import { MinusIcon, PlusIcon } from 'lucide-react';`] : []),
      `import { Button } from '@/components/ui/button';`,
      `import {`,
      ...components.map((name) => `  ${name},`),
      `} from '@/components/ui/drawer';`,
      '',
    ];
    const drawer = [
      `<Drawer${drawerProps}>`,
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
              ? canDismiss
                ? [
                    '        <DrawerClose asChild>',
                    '          <Button variant="outline">취소</Button>',
                    '        </DrawerClose>',
                  ]
                : [
                    '        <Button variant="outline" onClick={() => setOpen(false)}>',
                    '          취소',
                    '        </Button>',
                  ]
              : []),
            '      </DrawerFooter>',
          ]
        : []),
      '    </div>',
      '  </DrawerContent>',
      '</Drawer>',
    ];

    if (canDismiss) return [...imports, ...drawer].join('\n');

    /* dismissible을 끄면 열림 상태를 직접 관리해야 하므로 컴포넌트 형태로 표시 */
    return [
      ...imports,
      'export const DrawerDemo = () => {',
      `  const [open, setOpen] = useState(${defaultOpen});`,
      '',
      '  return (',
      ...drawer.map((line) => `    ${line}`),
      '  );',
      '};',
    ].join('\n');
  },
});
