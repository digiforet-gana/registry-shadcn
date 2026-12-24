import { definePlayground, formatDataArray } from '@/lib/playground';
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from './native-select';

const PLACEHOLDER = '음식을 선택하세요';

/* 그룹 예시 (optgroup) */
const GROUPS = [
  {
    label: '과일',
    options: [
      { value: 'apple', label: '사과' },
      { value: 'banana', label: '바나나' },
      { value: 'orange', label: '오렌지' },
    ],
  },
  {
    label: '채소',
    options: [
      { value: 'carrot', label: '당근' },
      { value: 'broccoli', label: '브로콜리' },
      { value: 'spinach', label: '시금치' },
    ],
  },
];
/* 그룹 없이 표시할 때의 옵션 목록 */
const OPTIONS = GROUPS.flatMap((group) => group.options);
/* defaultValue를 켰을 때 처음 선택되어 있는 옵션 */
const DEFAULT_VALUE = 'banana';
/* disabledItem을 켰을 때 비활성화할 옵션 */
const DISABLED_OPTION = 'orange';

/*
 * 처음 선택값
 * - defaultValue를 켜면 DEFAULT_VALUE
 * - 끄면 '' (숨긴 placeholder 옵션 선택, 지정하지 않으면 브라우저가 첫 번째 선택 가능한 옵션을 선택)
 */
const getInitialValue = (defaultValue: boolean) => (defaultValue ? DEFAULT_VALUE : '');

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'NativeSelect',
  importPath: '@/components/ui/native-select',
  controls: {
    size: {
      type: 'select',
      options: ['default', 'sm'],
      defaultValue: 'default',
    },
    /* 처음 선택되어 있는 옵션 (켜면 DEFAULT_VALUE) */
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

    /* options: 옵션 목록 구성 예시 */
    group: {
      type: 'boolean',
      defaultValue: true,
      group: 'options',
    },
  },

  render: ({ size, defaultValue, disabled, disabledItem, 'aria-invalid': ariaInvalid, group }) => (
    <NativeSelect
      /* defaultValue는 처음 렌더링될 때만 적용되므로 값이 바뀌면 key로 다시 마운트 */
      key={String(defaultValue)}
      size={size}
      defaultValue={getInitialValue(defaultValue)}
      disabled={disabled}
      aria-invalid={ariaInvalid || undefined}
    >
      {/* placeholder 역할: 처음에만 표시되고 목록에서는 숨겨져 다시 선택할 수 없음 */}
      <NativeSelectOption value="" disabled hidden>
        {PLACEHOLDER}
      </NativeSelectOption>
      {group
        ? GROUPS.map((item) => (
            <NativeSelectOptGroup key={item.label} label={item.label}>
              {item.options.map((option) => (
                <NativeSelectOption
                  key={option.value}
                  value={option.value}
                  disabled={disabledItem && option.value === DISABLED_OPTION}
                >
                  {option.label}
                </NativeSelectOption>
              ))}
            </NativeSelectOptGroup>
          ))
        : OPTIONS.map((option) => (
            <NativeSelectOption
              key={option.value}
              value={option.value}
              disabled={disabledItem && option.value === DISABLED_OPTION}
            >
              {option.label}
            </NativeSelectOption>
          ))}
    </NativeSelect>
  ),

  code: ({ defaultValue, disabledItem, 'aria-invalid': ariaInvalid, group }, formatProps) => {
    /* 일부 옵션 비활성화는 옵션 데이터의 disabled로 지정 */
    const withDisabled = (options: typeof OPTIONS) =>
      options.map((option) => ({
        ...option,
        disabled: disabledItem && option.value === DISABLED_OPTION ? true : undefined,
      }));
    /* 그룹 데이터 (그룹마다 레이블과 옵션 배열), 그룹을 끄면 옵션 배열 하나 */
    const data = group
      ? [
          'const groups = [',
          ...GROUPS.flatMap((item) => [
            '  {',
            `    label: '${item.label}',`,
            '    options: [',
            ...formatDataArray('options', withDisabled(item.options))
              .slice(1, -1)
              .map((line) => `    ${line}`),
            '    ],',
            '  },',
          ]),
          '];',
        ]
      : formatDataArray('options', withDisabled(OPTIONS));
    const optionLines = [
      '{options.map((option) => (',
      `  <NativeSelectOption key={option.value} value={option.value}${disabledItem ? ' disabled={option.disabled}' : ''}>`,
      '    {option.label}',
      '  </NativeSelectOption>',
      '))}',
    ];
    const list = group
      ? [
          '  {groups.map((group) => (',
          '    <NativeSelectOptGroup key={group.label} label={group.label}>',
          ...optionLines.map((line) => `      ${line.replace('{options.map', '{group.options.map')}`),
          '    </NativeSelectOptGroup>',
          '  ))}',
        ]
      : optionLines.map((line) => `  ${line}`);

    return [
      `import { NativeSelect${group ? ', NativeSelectOptGroup' : ''}, NativeSelectOption } from '@/components/ui/native-select';`,
      '',
      ...data,
      '',
      /* defaultValue="" : 숨긴 placeholder 옵션을 처음에 선택된 상태로 지정 (지정하지 않으면 브라우저가 첫 번째 선택 가능한 옵션을 선택) */
      `<NativeSelect${formatProps(['size'])} defaultValue="${getInitialValue(defaultValue)}"${formatProps(['disabled'])}${ariaInvalid ? ' aria-invalid' : ''}>`,
      `  <NativeSelectOption value="" disabled hidden>${PLACEHOLDER}</NativeSelectOption>`,
      ...list,
      '</NativeSelect>',
    ].join('\n');
  },
});
