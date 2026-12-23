import { BookmarkIcon } from 'lucide-react';
import { definePlayground } from '@/lib/playground';
import { Toggle } from './toggle';

/* 켜지면 아이콘 내부가 채워짐 */
const ICON_CLASS = 'group-data-[state=on]/toggle:fill-foreground';
const TEXT = '북마크';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Toggle',
  importPath: '@/components/ui/toggle',
  controls: {
    /* basic: Toggle 자체의 props */
    variant: {
      type: 'select',
      options: ['default', 'outline'],
      defaultValue: 'default',
    },
    size: {
      type: 'select',
      options: ['default', 'sm', 'lg'],
      defaultValue: 'default',
    },
    defaultPressed: {
      type: 'boolean',
      defaultValue: false,
    },
    disabled: { type: 'boolean', defaultValue: false },
    'aria-invalid': {
      type: 'boolean',
      defaultValue: false,
    },

    /* icon: 토글 안에 넣는 아이콘 예시 */
    icon: {
      type: 'boolean',
      defaultValue: true,
      group: 'icon',
    },
    'data-icon': {
      type: 'select',
      options: ['inline-start', 'inline-end'],
      defaultValue: 'inline-start',
      group: 'icon',
      disabled: { when: (values) => values.icon !== true },
    },
  },

  render: ({ icon, 'data-icon': dataIcon, ...props }) => {
    const iconElement = icon && <BookmarkIcon data-icon={dataIcon} className={ICON_CLASS} />;

    return (
      /* defaultPressed는 처음 렌더링될 때만 적용되므로 값이 바뀌면 key로 다시 마운트 */
      <Toggle key={String(props.defaultPressed)} aria-label="북마크 토글" {...props}>
        {dataIcon === 'inline-start' && iconElement}
        {TEXT}
        {dataIcon === 'inline-end' && iconElement}
      </Toggle>
    );
  },

  code: ({ icon, 'data-icon': dataIcon }, formatProps) => {
    const open = `<Toggle aria-label="북마크 토글"${formatProps(['variant', 'size', 'defaultPressed', 'disabled', 'aria-invalid'])}>`;
    const iconLine = `  <BookmarkIcon data-icon="${dataIcon}" className="${ICON_CLASS}" />`;
    /* 아이콘을 끄면 텍스트만, 켜면 data-icon에 따라 텍스트 앞 / 뒤에 배치 */
    const body = !icon
      ? [`${open}${TEXT}</Toggle>`]
      : [open, ...(dataIcon === 'inline-start' ? [iconLine, `  ${TEXT}`] : [`  ${TEXT}`, iconLine]), '</Toggle>'];

    return [
      ...(icon ? [`import { BookmarkIcon } from 'lucide-react';`] : []),
      `import { Toggle } from '@/components/ui/toggle';`,
      '',
      ...body,
    ].join('\n');
  },
});
