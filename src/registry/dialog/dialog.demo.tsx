import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog';

const TITLE = '변경 사항 저장';
const DESCRIPTION = '변경한 내용을 저장할까요? 저장한 뒤에도 다시 수정할 수 있습니다.';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Dialog',
  importPath: '@/components/ui/dialog',
  controls: {
    /* basic: Dialog 자체의 props */
    defaultOpen: { type: 'boolean', defaultValue: false },
    modal: {
      type: 'boolean',
      defaultValue: true,
    },
    showCloseButton: {
      type: 'boolean',
      defaultValue: true,
    },
    /* DialogFooter의 showCloseButton (DialogContent의 showCloseButton과 이름이 같아 구분) */
    footerCloseButton: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.footer !== true },
    },

    /* content: 다이얼로그 안에 넣는 예시 구성 (제목은 접근성을 위해 필수이므로 항상 표시) */
    description: {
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

  render: ({ defaultOpen, modal, showCloseButton, footerCloseButton, description, footer, cancel }) => (
    /* defaultOpen은 처음 렌더링될 때만 적용되므로 key로 다시 생성 */
    <Dialog key={String(defaultOpen)} defaultOpen={defaultOpen} modal={modal}>
      <DialogTrigger asChild>
        <Button variant="outline">다이얼로그 열기</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={showCloseButton} {...(description ? {} : { 'aria-describedby': undefined })}>
        <DialogHeader>
          <DialogTitle>{TITLE}</DialogTitle>
          {description && <DialogDescription>{DESCRIPTION}</DialogDescription>}
        </DialogHeader>
        {footer && (
          <DialogFooter showCloseButton={footerCloseButton}>
            {cancel && (
              <DialogClose asChild>
                <Button variant="outline">취소</Button>
              </DialogClose>
            )}
            <Button onClick={() => {}}>저장</Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  ),

  code: ({ showCloseButton, footerCloseButton, description, footer, cancel }, formatProps) => {
    const hasCancel = footer && cancel;
    const components = [
      'Dialog',
      ...(hasCancel ? ['DialogClose'] : []),
      'DialogContent',
      ...(description ? ['DialogDescription'] : []),
      ...(footer ? ['DialogFooter'] : []),
      'DialogHeader',
      'DialogTitle',
      'DialogTrigger',
    ];
    /* showCloseButton은 기본값이 true, 설명이 없으면 aria-describedby={undefined}로 경고 방지 */
    const contentProps = `${showCloseButton ? '' : ' showCloseButton={false}'}${description ? '' : ' aria-describedby={undefined}'}`;

    return [
      `import { Button } from '@/components/ui/button';`,
      `import {`,
      ...components.map((name) => `  ${name},`),
      `} from '@/components/ui/dialog';`,
      '',
      `<Dialog${formatProps(['defaultOpen', 'modal'])}>`,
      '  <DialogTrigger asChild>',
      '    <Button variant="outline">다이얼로그 열기</Button>',
      '  </DialogTrigger>',
      `  <DialogContent${contentProps}>`,
      '    <DialogHeader>',
      `      <DialogTitle>${TITLE}</DialogTitle>`,
      ...(description ? [`      <DialogDescription>${DESCRIPTION}</DialogDescription>`] : []),
      '    </DialogHeader>',
      ...(footer
        ? [
            `    <DialogFooter${footerCloseButton ? ' showCloseButton' : ''}>`,
            ...(hasCancel
              ? [
                  '      <DialogClose asChild>',
                  '        <Button variant="outline">취소</Button>',
                  '      </DialogClose>',
                ]
              : []),
            '      <Button onClick={() => {}}>저장</Button>',
            '    </DialogFooter>',
          ]
        : []),
      '  </DialogContent>',
      '</Dialog>',
    ].join('\n');
  },
});
