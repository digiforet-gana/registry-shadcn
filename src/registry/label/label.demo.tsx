import { definePlayground } from '@/lib/playground';
import { Checkbox } from '../checkbox/checkbox';
import { Label } from './label';

const TEXT = '이용약관에 동의합니다';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Label',
  importPath: '@/components/ui/label',
  controls: {
    /* checkbox: Label과 연결하는 입력 요소 예시 (Label 자체에는 설정할 props가 없음) */
    checkbox: {
      type: 'boolean',
      defaultValue: true,
      group: 'checkbox',
    },
    disabled: {
      type: 'boolean',
      defaultValue: false,
      group: 'checkbox',
      disabled: { when: (values) => values.checkbox !== true },
    },
  },

  render: ({ checkbox, disabled }) =>
    checkbox ? (
      <div className="flex items-center gap-2">
        <Checkbox id="label-demo" disabled={disabled} />
        <Label htmlFor="label-demo">{TEXT}</Label>
      </div>
    ) : (
      <Label>{TEXT}</Label>
    ),

  code: ({ checkbox }, formatProps) => {
    if (!checkbox) return [`import { Label } from '@/components/ui/label';`, '', `<Label>${TEXT}</Label>`].join('\n');

    return [
      `import { Checkbox } from '@/components/ui/checkbox';`,
      `import { Label } from '@/components/ui/label';`,
      '',
      '<div className="flex items-center gap-2">',
      `  <Checkbox id="terms"${formatProps(['disabled'])} />`,
      `  <Label htmlFor="terms">${TEXT}</Label>`,
      '</div>',
    ].join('\n');
  },
});
