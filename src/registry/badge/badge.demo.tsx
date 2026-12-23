import type { MouseEvent } from 'react';
import { BadgeCheckIcon } from 'lucide-react';
import { definePlayground } from '@/lib/playground';
import { Badge } from './badge';

/* 데모에서는 링크 이동 방지 */
const preventNavigation = (event: MouseEvent) => event.preventDefault();

/* 배지 텍스트 */
const LABEL = '인증됨';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Badge',
  importPath: '@/components/ui/badge',
  controls: {
    /* basic: Badge 자체의 props */
    variant: {
      type: 'select',
      options: ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'],
      defaultValue: 'default',
    },
    asLink: {
      type: 'boolean',
      defaultValue: false,
    },
    'aria-invalid': {
      type: 'boolean',
      defaultValue: false,
    },

    /* icon: 배지 안에 넣는 아이콘 예시 */
    icon: { type: 'boolean', defaultValue: true, group: 'icon' },
    'data-icon': {
      type: 'select',
      options: ['inline-start', 'inline-end'],
      defaultValue: 'inline-start',
      group: 'icon',
      disabled: { when: (values) => values.icon !== true },
    },
  },

  render: ({ variant, asLink, 'aria-invalid': ariaInvalid, icon, 'data-icon': dataIcon }) => {
    const iconElement = icon && <BadgeCheckIcon data-icon={dataIcon} />;
    const content = (
      <>
        {dataIcon === 'inline-start' && iconElement}
        {LABEL}
        {dataIcon === 'inline-end' && iconElement}
      </>
    );

    return asLink ? (
      <Badge variant={variant} aria-invalid={ariaInvalid} asChild>
        <a href="#" onClick={preventNavigation}>
          {content}
        </a>
      </Badge>
    ) : (
      <Badge variant={variant} aria-invalid={ariaInvalid}>
        {content}
      </Badge>
    );
  },

  code: ({ asLink, icon, 'data-icon': dataIcon }, formatProps) => {
    const props = `${formatProps(['variant', 'aria-invalid'])}${asLink ? ' asChild' : ''}`;
    const iconLine = `<BadgeCheckIcon data-icon="${dataIcon}" />`;
    /* 아이콘을 끄면 텍스트만, 켜면 data-icon에 따라 텍스트 앞 / 뒤에 배치 */
    const content = !icon ? [LABEL] : dataIcon === 'inline-start' ? [iconLine, LABEL] : [LABEL, iconLine];
    const imports = [
      ...(icon ? [`import { BadgeCheckIcon } from 'lucide-react';`] : []),
      `import { Badge } from '@/components/ui/badge';`,
    ];

    /* 미리보기와 동일하게 링크 이동 방지 (실제 사용 시 href를 지정하고 onClick 제거) */
    const body = asLink
      ? [
          `<Badge${props}>`,
          '  <a href="#" onClick={(event) => event.preventDefault()}>',
          ...content.map((line) => `    ${line}`),
          '  </a>',
          '</Badge>',
        ]
      : icon
        ? [`<Badge${props}>`, ...content.map((line) => `  ${line}`), '</Badge>']
        : [`<Badge${props}>${LABEL}</Badge>`];

    return `${imports.join('\n')}\n\n${body.join('\n')}`;
  },
});
