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

const TITLE = '프로젝트를 삭제할까요?';
const DESCRIPTION = '이 작업은 되돌릴 수 없습니다. 프로젝트가 영구적으로 삭제됩니다.';

/* 기본값과 다를 때만 variant / size 속성 문자열 생성 */
const buttonProps = (variant: string, defaultVariant: string, size: string) =>
  `${variant === defaultVariant ? '' : ` variant="${variant}"`}${size === 'default' ? '' : ` size="${size}"`}`;

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'AlertDialog',
  importPath: '@/components/ui/alert-dialog',
  controls: {
    defaultOpen: {
      type: 'boolean',
      defaultValue: false,
    },
    size: {
      type: 'select',
      options: ['default', 'sm'],
      defaultValue: 'default',
    },
    actionVariant: {
      type: 'select',
      options: BUTTON_VARIANTS,
      defaultValue: 'default',
    },
    actionSize: {
      type: 'select',
      options: BUTTON_SIZES,
      defaultValue: 'default',
    },
    cancelVariant: {
      type: 'select',
      options: BUTTON_VARIANTS,
      defaultValue: 'outline',
    },
    cancelSize: {
      type: 'select',
      options: BUTTON_SIZES,
      defaultValue: 'default',
    },

    /* media: 제목 위 아이콘 영역 예시 (AlertDialogMedia) */
    media: {
      type: 'boolean',
      defaultValue: true,
      group: 'media',
    },
    /*
     * content: 다이얼로그 안에 넣는 예시 구성
     * 제목은 접근성을 위해, 취소 버튼은 열릴 때 포커스를 받는 요소라서 항상 표시
     */
    description: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
  },

  /* defaultOpen은 처음 마운트될 때만 적용되므로 key로 다시 마운트 */
  render: ({ size, defaultOpen, actionVariant, actionSize, cancelVariant, cancelSize, media, description }) => (
    <AlertDialog key={String(defaultOpen)} defaultOpen={defaultOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="outline">프로젝트 삭제</Button>
      </AlertDialogTrigger>
      <AlertDialogContent size={size} {...(description ? {} : { 'aria-describedby': undefined })}>
        <AlertDialogHeader>
          {media && (
            <AlertDialogMedia>
              <Trash2Icon />
            </AlertDialogMedia>
          )}
          <AlertDialogTitle>{TITLE}</AlertDialogTitle>
          {description && <AlertDialogDescription>{DESCRIPTION}</AlertDialogDescription>}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant={cancelVariant} size={cancelSize}>
            취소
          </AlertDialogCancel>
          <AlertDialogAction variant={actionVariant} size={actionSize}>
            삭제
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),

  code: ({ actionVariant, actionSize, cancelVariant, cancelSize, media, description }, formatProps) =>
    [
      ...(media ? [`import { Trash2Icon } from 'lucide-react';`] : []),
      `import {`,
      `  AlertDialog,`,
      `  AlertDialogAction,`,
      `  AlertDialogCancel,`,
      `  AlertDialogContent,`,
      ...(description ? [`  AlertDialogDescription,`] : []),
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
      '    <Button variant="outline">프로젝트 삭제</Button>',
      '  </AlertDialogTrigger>',
      /* 설명이 없으면 존재하지 않는 설명을 가리키지 않도록 aria-describedby={undefined} 지정 */
      `  <AlertDialogContent${formatProps(['size'])}${description ? '' : ' aria-describedby={undefined}'}>`,
      '    <AlertDialogHeader>',
      ...(media ? ['      <AlertDialogMedia>', '        <Trash2Icon />', '      </AlertDialogMedia>'] : []),
      `      <AlertDialogTitle>${TITLE}</AlertDialogTitle>`,
      ...(description ? [`      <AlertDialogDescription>${DESCRIPTION}</AlertDialogDescription>`] : []),
      '    </AlertDialogHeader>',
      '    <AlertDialogFooter>',
      `      <AlertDialogCancel${buttonProps(cancelVariant, 'outline', cancelSize)}>취소</AlertDialogCancel>`,
      `      <AlertDialogAction${buttonProps(actionVariant, 'default', actionSize)}>삭제</AlertDialogAction>`,
      '    </AlertDialogFooter>',
      '  </AlertDialogContent>',
      '</AlertDialog>',
    ].join('\n'),
});
