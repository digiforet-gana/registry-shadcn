import { Trash2Icon } from 'lucide-react';
import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './alert-dialog';

/* 하단 버튼에 사용할 수 있는 Button variant / size (아이콘 전용 size는 텍스트 버튼에 맞지 않아 제외) */
const BUTTON_VARIANTS = ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'] as const;
const BUTTON_SIZES = ['default', 'xs', 'sm', 'lg'] as const;

/* 기본값과 다를 때만 variant / size 속성 문자열 생성 */
const buttonProps = (variant: string, defaultVariant: string, size: string) =>
  `${variant === defaultVariant ? '' : ` variant="${variant}"`}${size === 'default' ? '' : ` size="${size}"`}`;

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'AlertDialog',
  importPath: '@/components/ui/alert-dialog',
  controls: {
    /* sm: 폭이 좁고 내용이 가운데 정렬되며, 하단 버튼이 2열로 배치 */
    size: { type: 'select', options: ['default', 'sm'], defaultValue: 'default' },
    /* 처음부터 열린 상태로 표시 (처음 마운트될 때만 적용) */
    defaultOpen: { type: 'boolean', defaultValue: false },
    title: { type: 'text', defaultValue: 'Delete this project?' },
    description: {
      type: 'text',
      defaultValue: 'This action cannot be undone. This will permanently delete your project.',
    },
    /* 제목 옆 아이콘 영역 (AlertDialogMedia) */
    media: { type: 'boolean', defaultValue: true },
    /* 확인 버튼 (AlertDialogAction) 스타일 */
    actionVariant: { type: 'select', options: BUTTON_VARIANTS, defaultValue: 'default' },
    actionSize: { type: 'select', options: BUTTON_SIZES, defaultValue: 'default' },
    /* 취소 버튼 (AlertDialogCancel) 스타일 (기본 variant는 outline) */
    cancelVariant: { type: 'select', options: BUTTON_VARIANTS, defaultValue: 'outline' },
    cancelSize: { type: 'select', options: BUTTON_SIZES, defaultValue: 'default' },
  },

  /* defaultOpen은 처음 마운트될 때만 적용되므로 key로 다시 마운트 */
  render: ({ size, defaultOpen, title, description, media, actionVariant, actionSize, cancelVariant, cancelSize }) => (
    <AlertDialog key={String(defaultOpen)} defaultOpen={defaultOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Delete Project</Button>
      </AlertDialogTrigger>
      <AlertDialogContent size={size}>
        <AlertDialogHeader>
          {media && (
            <AlertDialogMedia>
              <Trash2Icon />
            </AlertDialogMedia>
          )}
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant={cancelVariant} size={cancelSize}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction variant={actionVariant} size={actionSize}>
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),

  code: ({ title, description, media, actionVariant, actionSize, cancelVariant, cancelSize }, formatProps) =>
    [
      ...(media ? [`import { Trash2Icon } from 'lucide-react';`] : []),
      `import {`,
      `  AlertDialog,`,
      `  AlertDialogAction,`,
      `  AlertDialogCancel,`,
      `  AlertDialogContent,`,
      `  AlertDialogDescription,`,
      `  AlertDialogFooter,`,
      `  AlertDialogHeader,`,
      ...(media ? [`  AlertDialogMedia,`] : []),
      `  AlertDialogTitle,`,
      `  AlertDialogTrigger,`,
      `} from '@/components/ui/alert-dialog';`,
      `import { Button } from '@/components/ui/button';`,
      '',
      `<AlertDialog${formatProps(['defaultOpen'])}>`,
      '  <AlertDialogTrigger asChild>',
      '    <Button variant="outline">Delete Project</Button>',
      '  </AlertDialogTrigger>',
      `  <AlertDialogContent${formatProps(['size'])}>`,
      '    <AlertDialogHeader>',
      ...(media ? ['      <AlertDialogMedia>', '        <Trash2Icon />', '      </AlertDialogMedia>'] : []),
      `      <AlertDialogTitle>${title}</AlertDialogTitle>`,
      `      <AlertDialogDescription>${description}</AlertDialogDescription>`,
      '    </AlertDialogHeader>',
      '    <AlertDialogFooter>',
      `      <AlertDialogCancel${buttonProps(cancelVariant, 'outline', cancelSize)}>Cancel</AlertDialogCancel>`,
      `      <AlertDialogAction${buttonProps(actionVariant, 'default', actionSize)}>Delete</AlertDialogAction>`,
      '    </AlertDialogFooter>',
      '  </AlertDialogContent>',
      '</AlertDialog>',
    ].join('\n'),
});
