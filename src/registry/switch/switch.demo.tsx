import { definePlayground } from '@/lib/playground';
import { Label } from '../label/label';
import { Switch } from './switch';

const LABEL = '비행기 모드';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Switch',
  importPath: '@/components/ui/switch',
  controls: {
    /* basic: Switch 자체의 props */
    size: {
      type: 'select',
      options: ['default', 'sm'],
      defaultValue: 'default',
    },
    defaultChecked: {
      type: 'boolean',
      defaultValue: false,
    },
    disabled: { type: 'boolean', defaultValue: false },
    'aria-invalid': {
      type: 'boolean',
      defaultValue: false,
    },

    /* label: 스위치 옆 레이블 예시 */
    label: {
      type: 'boolean',
      defaultValue: true,
      group: 'label',
    },
  },

  render: ({ label, ...props }) =>
    /* defaultChecked는 처음 렌더링될 때만 적용되므로 값이 바뀌면 key로 다시 마운트 */
    label ? (
      <div className="flex items-center gap-2">
        <Switch key={String(props.defaultChecked)} id="switch-demo" {...props} />
        <Label htmlFor="switch-demo">{LABEL}</Label>
      </div>
    ) : (
      <Switch key={String(props.defaultChecked)} aria-label={LABEL} {...props} />
    ),

  code: ({ label }, formatProps) => {
    const props = formatProps(['size', 'defaultChecked', 'disabled', 'aria-invalid']);

    if (!label) {
      return [`import { Switch } from '@/components/ui/switch';`, '', `<Switch aria-label="${LABEL}"${props} />`].join(
        '\n',
      );
    }

    return [
      `import { Label } from '@/components/ui/label';`,
      `import { Switch } from '@/components/ui/switch';`,
      '',
      '<div className="flex items-center gap-2">',
      `  <Switch id="airplane-mode"${props} />`,
      `  <Label htmlFor="airplane-mode">${LABEL}</Label>`,
      '</div>',
    ].join('\n');
  },
});
