import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Dialog',
  importPath: '@/components/ui/dialog',
  controls: {
    /* 처음 렌더링될 때 열린 상태로 시작 */
    defaultOpen: { type: 'boolean', defaultValue: false },
    /* true면 바깥 요소와 상호작용 차단 + 오버레이 표시, false면 오버레이 없이 바깥 요소 사용 가능 */
    modal: { type: 'boolean', defaultValue: true },
    title: { type: 'text', defaultValue: 'Dialog Title' },
    description: { type: 'text', defaultValue: 'Dialog Description' },
    /* DialogContent 우측 상단 X 버튼 */
    showCloseButton: { type: 'boolean', defaultValue: true },
    /* DialogFooter의 Close 버튼 */
    showFooterCloseButton: { type: 'boolean', defaultValue: true },
  },

  render: ({ defaultOpen, modal, title, description, showCloseButton, showFooterCloseButton }) => (
    /* defaultOpen은 처음 렌더링될 때만 적용되므로 key로 다시 생성 */
    <Dialog key={String(defaultOpen)} defaultOpen={defaultOpen} modal={modal}>
      <DialogTrigger asChild>
        <Button variant="outline">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={showCloseButton}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton={showFooterCloseButton}>
          <Button onClick={() => {}}>Confirm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),

  code: ({ title, description, showCloseButton, showFooterCloseButton }, formatProps) =>
    [
      `import { Button } from '@/components/ui/button';`,
      `import {`,
      `  Dialog,`,
      `  DialogContent,`,
      `  DialogDescription,`,
      `  DialogFooter,`,
      `  DialogHeader,`,
      `  DialogTitle,`,
      `  DialogTrigger,`,
      `} from '@/components/ui/dialog';`,
      '',
      `<Dialog${formatProps(['defaultOpen', 'modal'])}>`,
      '  <DialogTrigger asChild>',
      '    <Button variant="outline">Open Dialog</Button>',
      '  </DialogTrigger>',
      /* showCloseButton은 기본값이 true, DialogFooter의 showCloseButton은 기본값이 false */
      `  <DialogContent${showCloseButton ? '' : ' showCloseButton={false}'}>`,
      '    <DialogHeader>',
      `      <DialogTitle>${title}</DialogTitle>`,
      `      <DialogDescription>${description}</DialogDescription>`,
      '    </DialogHeader>',
      `    <DialogFooter${showFooterCloseButton ? ' showCloseButton' : ''}>`,
      '      <Button onClick={() => {}}>Confirm</Button>',
      '    </DialogFooter>',
      '  </DialogContent>',
      '</Dialog>',
    ].join('\n'),
});
