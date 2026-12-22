import { definePlayground } from '@/lib/playground';
import { Label } from '../label/label';
import { RadioGroup, RadioGroupItem } from './radio-group';

const OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'comfortable', label: 'Comfortable' },
  { value: 'compact', label: 'Compact' },
];
/* disabledItem을 켰을 때 비활성화할 항목 */
const DISABLED_OPTION = 'compact';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'RadioGroup',
  importPath: '@/components/ui/radio-group',
  controls: {
    /* 처음 선택되어 있는 항목 (예시에서는 항상 지정하므로 Usage에도 항상 표시) */
    defaultValue: {
      type: 'select',
      options: OPTIONS.map((option) => option.value),
      defaultValue: 'comfortable',
    },
    /* 항목 배치 방향 (키보드 화살표 이동 방향도 함께 변경) */
    orientation: { type: 'select', options: ['vertical', 'horizontal'], defaultValue: 'vertical' },
    /* 텍스트 방향 (rtl이면 가로 배치와 키보드 좌우 이동이 반대) */
    dir: { type: 'select', options: ['ltr', 'rtl'], defaultValue: 'ltr' },
    /* 키보드로 마지막 항목에서 다음으로 이동하면 첫 항목으로 돌아감 */
    loop: { type: 'boolean', defaultValue: true },
    disabled: { type: 'boolean', defaultValue: false },
    /* 폼 제출 시 선택 필수 */
    required: { type: 'boolean', defaultValue: false },
    /* 폼 검증 실패 등 오류 상태 표시 */
    'aria-invalid': { type: 'boolean', defaultValue: false },
    /* 일부 항목(RadioGroupItem)만 비활성화 */
    disabledItem: { type: 'boolean', defaultValue: false },
  },

  render: ({ defaultValue, orientation, dir, loop, disabled, required, 'aria-invalid': ariaInvalid, disabledItem }) => (
    <RadioGroup
      /* defaultValue는 처음 렌더링할 때만 적용되므로 바뀌면 다시 생성 */
      key={defaultValue}
      defaultValue={defaultValue}
      orientation={orientation}
      dir={dir}
      loop={loop}
      disabled={disabled}
      required={required}
      className={orientation === 'horizontal' ? 'flex w-fit gap-4' : 'w-fit'}
    >
      {OPTIONS.map((option) => (
        <div key={option.value} className="flex items-center gap-2">
          <RadioGroupItem
            id={`radio-${option.value}`}
            value={option.value}
            disabled={disabledItem && option.value === DISABLED_OPTION}
            aria-invalid={ariaInvalid}
          />
          <Label htmlFor={`radio-${option.value}`}>{option.label}</Label>
        </div>
      ))}
    </RadioGroup>
  ),

  code: ({ defaultValue, orientation, 'aria-invalid': ariaInvalid, disabledItem }, formatProps) => {
    const isHorizontal = orientation === 'horizontal';
    const items = OPTIONS.flatMap((option) => {
      const disabledAttr = disabledItem && option.value === DISABLED_OPTION ? ' disabled' : '';

      return [
        '  <div className="flex items-center gap-2">',
        `    <RadioGroupItem id="${option.value}" value="${option.value}"${disabledAttr}${ariaInvalid ? ' aria-invalid' : ''} />`,
        `    <Label htmlFor="${option.value}">${option.label}</Label>`,
        '  </div>',
      ];
    });

    return [
      `import { Label } from '@/components/ui/label';`,
      `import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';`,
      '',
      `<RadioGroup defaultValue="${defaultValue}"${formatProps(['orientation', 'dir', 'loop', 'disabled', 'required'])} className="${isHorizontal ? 'flex w-fit gap-4' : 'w-fit'}">`,
      ...items,
      '</RadioGroup>',
    ].join('\n');
  },
});
