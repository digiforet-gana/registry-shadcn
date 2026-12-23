import { definePlayground } from '@/lib/playground';
import { Label } from '../label/label';
import { Checkbox } from './checkbox';

const LABEL = '이용약관에 동의합니다';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Checkbox',
  importPath: '@/components/ui/checkbox',
  controls: {
    /* basic: Checkbox 자체의 props */
    defaultChecked: { type: 'boolean', defaultValue: false },
    disabled: { type: 'boolean', defaultValue: false },
    'aria-invalid': {
      type: 'boolean',
      defaultValue: false,
    },

    /* label: 옆에 표시하는 레이블 (Label의 htmlFor와 Checkbox의 id로 연결, 레이블을 눌러도 체크됨) */
    label: {
      type: 'boolean',
      defaultValue: true,
      group: 'label',
    },
  },

  render: ({ label, ...props }) => {
    /* defaultChecked는 처음 렌더링될 때만 적용되므로 값이 바뀌면 key로 다시 마운트 */
    const checkbox = <Checkbox key={String(props.defaultChecked)} id="terms" {...props} />;

    return label ? (
      <div className="flex items-center gap-2">
        {checkbox}
        <Label htmlFor="terms">{LABEL}</Label>
      </div>
    ) : (
      checkbox
    );
  },

  code: ({ label }, formatProps) => {
    const props = formatProps(['defaultChecked', 'disabled', 'aria-invalid']);

    if (!label) {
      return [`import { Checkbox } from '@/components/ui/checkbox';`, '', `<Checkbox${props} />`].join('\n');
    }

    return [
      `import { Checkbox } from '@/components/ui/checkbox';`,
      `import { Label } from '@/components/ui/label';`,
      '',
      '<div className="flex items-center gap-2">',
      `  <Checkbox id="terms"${props} />`,
      `  <Label htmlFor="terms">${LABEL}</Label>`,
      '</div>',
    ].join('\n');
  },
});
