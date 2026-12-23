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
    disabled: { type: 'boolean', defaultValue: false },
    'aria-invalid': {
      type: 'boolean',
      defaultValue: false,
    },

    /* options: 옵션 목록 구성 예시 */
    placeholder: {
      type: 'boolean',
      defaultValue: true,
      group: 'options',
    },
    group: {
      type: 'boolean',
      defaultValue: true,
      group: 'options',
    },
  },

  render: ({ size, disabled, 'aria-invalid': ariaInvalid, placeholder, group }) => (
    <NativeSelect
      /* placeholder 표시 여부에 따라 처음 선택값이 달라지므로 다시 마운트 */
      key={String(placeholder)}
      size={size}
      defaultValue={placeholder ? '' : undefined}
      disabled={disabled}
      aria-invalid={ariaInvalid || undefined}
    >
      {/* placeholder 역할: 처음에만 표시되고 목록에서는 숨겨져 다시 선택할 수 없음 */}
      {placeholder && (
        <NativeSelectOption value="" disabled hidden>
          {PLACEHOLDER}
        </NativeSelectOption>
      )}
      {group
        ? GROUPS.map((item) => (
            <NativeSelectOptGroup key={item.label} label={item.label}>
              {item.options.map((option) => (
                <NativeSelectOption key={option.value} value={option.value}>
                  {option.label}
                </NativeSelectOption>
              ))}
            </NativeSelectOptGroup>
          ))
        : OPTIONS.map((option) => (
            <NativeSelectOption key={option.value} value={option.value}>
              {option.label}
            </NativeSelectOption>
          ))}
    </NativeSelect>
  ),

  code: ({ 'aria-invalid': ariaInvalid, placeholder, group }, formatProps) => {
    /* 그룹 데이터 (그룹마다 레이블과 옵션 배열), 그룹을 끄면 옵션 배열 하나 */
    const data = group
      ? [
          'const groups = [',
          ...GROUPS.flatMap((item) => [
            '  {',
            `    label: '${item.label}',`,
            '    options: [',
            ...formatDataArray('options', item.options)
              .slice(1, -1)
              .map((line) => `    ${line}`),
            '    ],',
            '  },',
          ]),
          '];',
        ]
      : formatDataArray('options', OPTIONS);
    const optionLines = [
      '{options.map((option) => (',
      '  <NativeSelectOption key={option.value} value={option.value}>',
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
      `<NativeSelect${formatProps(['size'])}${placeholder ? ' defaultValue=""' : ''}${formatProps(['disabled'])}${ariaInvalid ? ' aria-invalid' : ''}>`,
      ...(placeholder ? [`  <NativeSelectOption value="" disabled hidden>${PLACEHOLDER}</NativeSelectOption>`] : []),
      ...list,
      '</NativeSelect>',
    ].join('\n');
  },
});
