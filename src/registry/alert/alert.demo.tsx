import { CircleAlertIcon, EllipsisVerticalIcon, InfoIcon } from 'lucide-react';
import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import { Alert, AlertAction, AlertDescription, AlertTitle } from './alert';

const TITLE = '알려드립니다';
const DESCRIPTION = 'CLI를 사용해 앱에 컴포넌트를 추가할 수 있습니다.';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Alert',
  importPath: '@/components/ui/alert',
  controls: {
    /* basic: Alert 자체의 props */
    variant: {
      type: 'select',
      options: ['default', 'destructive'],
      defaultValue: 'default',
    },

    /* icon: 왼쪽 아이콘 예시 (variant에 따라 정보 / 경고 아이콘) */
    icon: {
      type: 'boolean',
      defaultValue: true,
      group: 'icon',
    },
    /* content: 제목 / 설명 예시 (AlertTitle, AlertDescription) */
    title: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    description: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    /* action: 우측 상단 동작 버튼 예시 (AlertAction) */
    action: {
      type: 'boolean',
      defaultValue: true,
      group: 'action',
    },
  },

  render: ({ variant, icon, title, description, action }) => {
    const Icon = variant === 'destructive' ? CircleAlertIcon : InfoIcon;

    return (
      <Alert variant={variant} className="max-w-md">
        {icon && <Icon />}
        {title && <AlertTitle>{TITLE}</AlertTitle>}
        {description && <AlertDescription>{DESCRIPTION}</AlertDescription>}
        {action && (
          <AlertAction>
            <Button variant="ghost" size="icon-sm" aria-label="더보기" onClick={() => {}}>
              <EllipsisVerticalIcon />
            </Button>
          </AlertAction>
        )}
      </Alert>
    );
  },

  code: ({ variant, icon, title, description, action }, formatProps) => {
    const iconName = variant === 'destructive' ? 'CircleAlertIcon' : 'InfoIcon';
    const components = [
      'Alert',
      ...(action ? ['AlertAction'] : []),
      ...(description ? ['AlertDescription'] : []),
      ...(title ? ['AlertTitle'] : []),
    ];
    const icons = [...(icon ? [iconName] : []), ...(action ? ['EllipsisVerticalIcon'] : [])].sort();

    return [
      ...(icons.length > 0 ? [`import { ${icons.join(', ')} } from 'lucide-react';`] : []),
      `import { ${components.join(', ')} } from '@/components/ui/alert';`,
      ...(action ? [`import { Button } from '@/components/ui/button';`] : []),
      '',
      `<Alert${formatProps(['variant'])} className="max-w-md">`,
      ...(icon ? [`  <${iconName} />`] : []),
      ...(title ? [`  <AlertTitle>${TITLE}</AlertTitle>`] : []),
      ...(description ? [`  <AlertDescription>${DESCRIPTION}</AlertDescription>`] : []),
      ...(action
        ? [
            '  <AlertAction>',
            '    <Button variant="ghost" size="icon-sm" aria-label="더보기" onClick={() => {}}>',
            '      <EllipsisVerticalIcon />',
            '    </Button>',
            '  </AlertAction>',
          ]
        : []),
      '</Alert>',
    ].join('\n');
  },
});
