import { definePlayground, formatDataArray } from '@/lib/playground';
import { Button } from '../button/button';
import { Input } from '../input/input';
import { Label } from '../label/label';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './sheet';

const FIELDS = [
  { id: 'name', label: '이름', defaultValue: '홍길동' },
  { id: 'username', label: '사용자 이름', defaultValue: '@gildong' },
];

const TITLE = '프로필 수정';
const DESCRIPTION = '프로필 정보를 수정한 뒤 저장 버튼을 눌러주세요.';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Sheet',
  importPath: '@/components/ui/sheet',
  controls: {
    /* basic: Sheet / SheetContent의 props */
    side: {
      type: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      defaultValue: 'right',
    },
    defaultOpen: { type: 'boolean', defaultValue: false },
    modal: {
      type: 'boolean',
      defaultValue: true,
    },
    showCloseButton: {
      type: 'boolean',
      defaultValue: true,
    },

    /* content: 시트 안에 넣는 예시 구성 (제목은 접근성을 위해 필수이므로 항상 표시) */
    description: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    form: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    footer: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    close: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
      disabled: { when: (values) => values.footer !== true },
    },
  },

  render: ({ side, showCloseButton, defaultOpen, modal, description, form, footer, close }) => (
    /* defaultOpen은 처음 렌더링할 때만 적용되므로 바뀌면 다시 생성 */
    <Sheet key={String(defaultOpen)} defaultOpen={defaultOpen} modal={modal}>
      <SheetTrigger asChild>
        <Button variant="outline">시트 열기</Button>
      </SheetTrigger>
      <SheetContent
        side={side}
        showCloseButton={showCloseButton}
        {...(description ? {} : { 'aria-describedby': undefined })}
      >
        <SheetHeader>
          <SheetTitle>{TITLE}</SheetTitle>
          {description && <SheetDescription>{DESCRIPTION}</SheetDescription>}
        </SheetHeader>
        {form && (
          <div className="grid gap-4 px-4">
            {FIELDS.map((field) => (
              <div key={field.id} className="grid gap-2">
                <Label htmlFor={`sheet-${field.id}`}>{field.label}</Label>
                <Input id={`sheet-${field.id}`} defaultValue={field.defaultValue} />
              </div>
            ))}
          </div>
        )}
        {footer && (
          <SheetFooter>
            <Button onClick={() => {}}>변경사항 저장</Button>
            {close && (
              <SheetClose asChild>
                <Button variant="outline">닫기</Button>
              </SheetClose>
            )}
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  ),

  code: ({ showCloseButton, description, form, footer, close }, formatProps) => {
    const sheetImports = [
      'Sheet',
      ...(footer && close ? ['SheetClose'] : []),
      'SheetContent',
      ...(description ? ['SheetDescription'] : []),
      ...(footer ? ['SheetFooter'] : []),
      'SheetHeader',
      'SheetTitle',
      'SheetTrigger',
    ];

    return [
      `import { Button } from '@/components/ui/button';`,
      ...(form
        ? [`import { Input } from '@/components/ui/input';`, `import { Label } from '@/components/ui/label';`]
        : []),
      `import {`,
      ...sheetImports.map((name) => `  ${name},`),
      `} from '@/components/ui/sheet';`,
      '',
      ...(form ? [...formatDataArray('fields', FIELDS), ''] : []),
      `<Sheet${formatProps(['defaultOpen', 'modal'])}>`,
      '  <SheetTrigger asChild>',
      '    <Button variant="outline">시트 열기</Button>',
      '  </SheetTrigger>',
      /* showCloseButton은 기본값이 true이므로 끈 경우에만 표시, 설명이 없으면 aria-describedby={undefined}로 경고 방지 */
      `  <SheetContent${formatProps(['side'])}${showCloseButton ? '' : ' showCloseButton={false}'}${description ? '' : ' aria-describedby={undefined}'}>`,
      '    <SheetHeader>',
      `      <SheetTitle>${TITLE}</SheetTitle>`,
      ...(description ? [`      <SheetDescription>${DESCRIPTION}</SheetDescription>`] : []),
      '    </SheetHeader>',
      ...(form
        ? [
            '    <div className="grid gap-4 px-4">',
            '      {fields.map((field) => (',
            '        <div key={field.id} className="grid gap-2">',
            '          <Label htmlFor={`sheet-${field.id}`}>{field.label}</Label>',
            '          <Input id={`sheet-${field.id}`} defaultValue={field.defaultValue} />',
            '        </div>',
            '      ))}',
            '    </div>',
          ]
        : []),
      ...(footer
        ? [
            '    <SheetFooter>',
            '      <Button onClick={() => {}}>변경사항 저장</Button>',
            ...(close
              ? ['      <SheetClose asChild>', '        <Button variant="outline">닫기</Button>', '      </SheetClose>']
              : []),
            '    </SheetFooter>',
          ]
        : []),
      '  </SheetContent>',
      '</Sheet>',
    ].join('\n');
  },
});
