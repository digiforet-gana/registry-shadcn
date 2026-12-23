import { PlusIcon } from 'lucide-react';
import { definePlayground } from '@/lib/playground';
import { Button } from './button';

/* 버튼 텍스트 (icon 계열 size에서는 aria-label로 사용) */
const LABEL = '추가';

/* icon 계열 size는 아이콘만 표시 */
const isIconSize = (size: string) => size.startsWith('icon');

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Button',
  importPath: '@/components/ui/button',
  controls: {
    /* basic: Button 자체의 props */
    variant: {
      type: 'select',
      options: ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'],
      defaultValue: 'default',
    },
    size: {
      type: 'select',
      options: ['default', 'xs', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg'],
      defaultValue: 'default',
    },
    disabled: { type: 'boolean', defaultValue: false },
    'aria-invalid': {
      type: 'boolean',
      defaultValue: false,
    },

    /* icon: 버튼 안에 넣는 아이콘 예시 (icon 계열 size는 아이콘만 표시하므로 컨트롤 비활성화) */
    icon: {
      type: 'boolean',
      defaultValue: true,
      group: 'icon',
      disabled: {
        when: (values) => isIconSize(values.size as string),
      },
    },
    'data-icon': {
      type: 'select',
      options: ['inline-start', 'inline-end'],
      defaultValue: 'inline-start',
      group: 'icon',
      disabled: {
        when: (values) => values.icon !== true || isIconSize(values.size as string),
      },
    },
  },

  render: ({ variant, size, disabled, 'aria-invalid': ariaInvalid, icon, 'data-icon': dataIcon }) => {
    const props = { variant, size, disabled, 'aria-invalid': ariaInvalid, onClick: () => {} };

    /* icon 계열 size는 아이콘만 표시하고, 텍스트는 접근성을 위한 aria-label로 사용 */
    if (isIconSize(size)) {
      return (
        <Button {...props} aria-label={LABEL}>
          <PlusIcon />
        </Button>
      );
    }

    const iconElement = icon && <PlusIcon data-icon={dataIcon} />;

    return (
      <Button {...props}>
        {dataIcon === 'inline-start' && iconElement}
        {LABEL}
        {dataIcon === 'inline-end' && iconElement}
      </Button>
    );
  },

  code: ({ size, icon, 'data-icon': dataIcon }, formatProps) => {
    /* 클릭 이벤트 연결 위치를 보여주기 위해 onClick은 항상 표시 */
    const props = `${formatProps(['variant', 'size', 'disabled', 'aria-invalid'])} onClick={() => {}}`;
    const buttonImport = `import { Button } from '@/components/ui/button';`;
    const iconImport = `import { PlusIcon } from 'lucide-react';`;

    if (isIconSize(size)) {
      return `${iconImport}\n${buttonImport}\n\n<Button${props} aria-label="${LABEL}">\n  <PlusIcon />\n</Button>`;
    }
    if (!icon) {
      return `${buttonImport}\n\n<Button${props}>${LABEL}</Button>`;
    }

    /* data-icon에 따라 아이콘을 텍스트 앞 / 뒤에 배치 */
    const iconLine = `<PlusIcon data-icon="${dataIcon}" />`;
    const content = dataIcon === 'inline-start' ? [iconLine, LABEL] : [LABEL, iconLine];

    return `${iconImport}\n${buttonImport}\n\n<Button${props}>\n${content.map((line) => `  ${line}`).join('\n')}\n</Button>`;
  },
});
