import { definePlayground, formatDataArray } from '@/lib/playground';
import { Label } from '../label/label';
import { RadioGroup, RadioGroupItem } from './radio-group';

const OPTIONS = [
  { value: 'default', label: '기본' },
  { value: 'comfortable', label: '넓게' },
  { value: 'compact', label: '좁게' },
];
/* disabledItem을 켰을 때 비활성화할 항목 */
const DISABLED_OPTION = 'compact';
/* 처음 선택되어 있는 항목 */
const DEFAULT_VALUE = 'comfortable';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'RadioGroup',
  importPath: '@/components/ui/radio-group',
  controls: {
    orientation: {
      type: 'select',
      options: ['none', 'vertical', 'horizontal'],
      defaultValue: 'none',
    },
    loop: {
      type: 'boolean',
      defaultValue: true,
    },
    /* 처음 선택되어 있는 항목 (켜면 DEFAULT_VALUE, 끄면 선택 없음) */
    defaultValue: {
      type: 'boolean',
      defaultValue: false,
    },
    disabled: { type: 'boolean', defaultValue: false },
    disabledItem: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.disabled === true },
    },
    'aria-invalid': {
      type: 'boolean',
      defaultValue: false,
    },

    /* label: 항목 이름 표시 예시 */
    label: {
      type: 'boolean',
      defaultValue: true,
      group: 'label',
    },
  },

  render: ({ orientation, loop, defaultValue, disabled, 'aria-invalid': ariaInvalid, disabledItem, label }) => (
    /* defaultValue는 처음 렌더링될 때만 적용되므로 값이 바뀌면 key로 다시 마운트 */
    <RadioGroup
      key={String(defaultValue)}
      defaultValue={defaultValue ? DEFAULT_VALUE : undefined}
      orientation={orientation === 'none' ? undefined : orientation}
      loop={loop}
      disabled={disabled}
      className={orientation === 'horizontal' ? 'flex w-fit gap-4' : 'w-fit'}
    >
      {OPTIONS.map((option) => {
        const itemProps = {
          id: `radio-${option.value}`,
          value: option.value,
          disabled: disabledItem && option.value === DISABLED_OPTION,
          'aria-invalid': ariaInvalid,
        };

        return label ? (
          <div key={option.value} className="flex items-center gap-2">
            <RadioGroupItem {...itemProps} />
            <Label htmlFor={itemProps.id}>{option.label}</Label>
          </div>
        ) : (
          <RadioGroupItem key={option.value} {...itemProps} aria-label={option.label} />
        );
      })}
    </RadioGroup>
  ),

  code: ({ orientation, defaultValue, 'aria-invalid': ariaInvalid, disabledItem, label }, formatProps) => {
    const isHorizontal = orientation === 'horizontal';
    /* 일부 항목 비활성화는 데이터의 disabled로 지정 */
    const options = OPTIONS.map((option) => ({
      ...option,
      disabled: disabledItem && option.value === DISABLED_OPTION ? true : undefined,
    }));
    const itemAttrs = `${disabledItem ? ' disabled={option.disabled}' : ''}${ariaInvalid ? ' aria-invalid' : ''}`;
    const items = label
      ? [
          '  {options.map((option) => (',
          '    <div key={option.value} className="flex items-center gap-2">',
          `      <RadioGroupItem id={option.value} value={option.value}${itemAttrs} />`,
          '      <Label htmlFor={option.value}>{option.label}</Label>',
          '    </div>',
          '  ))}',
        ]
      : [
          '  {options.map((option) => (',
          `    <RadioGroupItem key={option.value} value={option.value} aria-label={option.label}${itemAttrs} />`,
          '  ))}',
        ];

    return [
      ...(label ? [`import { Label } from '@/components/ui/label';`] : []),
      `import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';`,
      '',
      ...formatDataArray('options', options),
      '',
      `<RadioGroup${defaultValue ? ` defaultValue="${DEFAULT_VALUE}"` : ''}${formatProps(['orientation', 'loop', 'disabled'])} className="${isHorizontal ? 'flex w-fit gap-4' : 'w-fit'}">`,
      ...items,
      '</RadioGroup>',
    ].join('\n');
  },
});
