import { Fragment } from 'react';
import { definePlayground, formatDataArray } from '@/lib/playground';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from './select';

const FRUITS = [
  { value: 'apple', label: '사과' },
  { value: 'banana', label: '바나나' },
  { value: 'blueberry', label: '블루베리' },
  { value: 'grapes', label: '포도' },
  { value: 'pineapple', label: '파인애플' },
];
const VEGETABLES = [
  { value: 'carrot', label: '당근' },
  { value: 'broccoli', label: '브로콜리' },
  { value: 'spinach', label: '시금치' },
];
/* 그룹별로 묶어서 표시 (그룹 사이에는 SelectSeparator) */
const GROUPS = [
  { label: '과일', items: FRUITS },
  { label: '채소', items: VEGETABLES },
];
/* 그룹 없이 표시할 때의 항목 목록 */
const ITEMS = [...FRUITS, ...VEGETABLES];
/* disabledItem을 켰을 때 비활성화할 항목 */
const DISABLED_FRUIT = 'grapes';
const PLACEHOLDER = '과일을 선택하세요';
/* defaultValue를 켰을 때 처음 선택되어 있는 항목 */
const DEFAULT_VALUE = 'banana';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Select',
  importPath: '@/components/ui/select',
  controls: {
    size: {
      type: 'select',
      options: ['default', 'sm'],
      defaultValue: 'default',
    },
    position: {
      type: 'select',
      options: ['item-aligned', 'popper'],
      defaultValue: 'item-aligned',
    },
    side: {
      type: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      defaultValue: 'bottom',
      disabled: { when: (values) => values.position !== 'popper' },
    },
    sideOffset: {
      type: 'select',
      options: ['0', '4', '8', '16'],
      defaultValue: '0',
      unit: 'px',
      disabled: { when: (values) => values.position !== 'popper' },
    },
    align: {
      type: 'select',
      options: ['start', 'center', 'end'],
      defaultValue: 'center',
      disabled: { when: (values) => values.position !== 'popper' },
    },
    alignOffset: {
      type: 'select',
      options: ['0', '4', '8', '16'],
      defaultValue: '0',
      unit: 'px',
      disabled: { when: (values) => values.position !== 'popper' },
    },
    /* 처음 선택되어 있는 항목 (켜면 DEFAULT_VALUE, 끄면 placeholder 표시) */
    defaultValue: {
      type: 'boolean',
      defaultValue: false,
    },
    defaultOpen: { type: 'boolean', defaultValue: false },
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

    /* group: 항목 구성 예시 */
    group: {
      type: 'boolean',
      defaultValue: true,
      group: 'group',
    },
    label: {
      type: 'boolean',
      defaultValue: true,
      group: 'group',
      disabled: { when: (values) => values.group !== true },
    },
    separator: {
      type: 'boolean',
      defaultValue: true,
      group: 'group',
      disabled: { when: (values) => values.group !== true },
    },
  },

  render: ({
    size,
    position,
    side,
    align,
    sideOffset,
    alignOffset,
    defaultValue,
    defaultOpen,
    disabled,
    'aria-invalid': ariaInvalid,
    disabledItem,
    group,
    label,
    separator,
  }) => {
    const renderItems = (items: typeof FRUITS) =>
      items.map((item) => (
        <SelectItem key={item.value} value={item.value} disabled={disabledItem && item.value === DISABLED_FRUIT}>
          {item.label}
        </SelectItem>
      ));

    return (
      /* defaultValue / defaultOpen은 처음 렌더링될 때만 적용되므로 값이 바뀌면 key로 다시 마운트 */
      <Select
        key={`${defaultValue}-${defaultOpen}`}
        defaultValue={defaultValue ? DEFAULT_VALUE : undefined}
        defaultOpen={defaultOpen}
        disabled={disabled}
      >
        <SelectTrigger size={size} aria-invalid={ariaInvalid} className="w-48">
          <SelectValue placeholder={PLACEHOLDER} />
        </SelectTrigger>
        <SelectContent
          position={position}
          side={side}
          align={align}
          sideOffset={Number(sideOffset)}
          alignOffset={Number(alignOffset)}
        >
          {group
            ? GROUPS.map((item, index) => (
                <Fragment key={item.label}>
                  {separator && index > 0 && <SelectSeparator />}
                  <SelectGroup>
                    {label && <SelectLabel>{item.label}</SelectLabel>}
                    {renderItems(item.items)}
                  </SelectGroup>
                </Fragment>
              ))
            : renderItems(ITEMS)}
        </SelectContent>
      </Select>
    );
  },

  code: ({ position, sideOffset, alignOffset, defaultValue, disabledItem, group, label, separator }, formatProps) => {
    /* 일부 항목 비활성화는 항목 데이터의 disabled로 지정 */
    const withDisabled = (items: typeof FRUITS) =>
      items.map((item) => ({
        ...item,
        disabled: disabledItem && item.value === DISABLED_FRUIT ? true : undefined,
      }));
    /* 그룹 데이터 (그룹마다 레이블과 항목 배열), 그룹을 끄면 항목 배열 하나 */
    const data = group
      ? [
          'const groups = [',
          ...GROUPS.flatMap((item) => [
            '  {',
            `    label: '${item.label}',`,
            '    items: [',
            ...formatDataArray('items', withDisabled(item.items))
              .slice(1, -1)
              .map((line) => `    ${line}`),
            '    ],',
            '  },',
          ]),
          '];',
        ]
      : formatDataArray('items', withDisabled(ITEMS));
    /* sideOffset / alignOffset은 숫자 prop이므로 직접 출력 (기본값 0) */
    const offsetAttrs = `${sideOffset === '0' ? '' : ` sideOffset={${sideOffset}}`}${alignOffset === '0' ? '' : ` alignOffset={${alignOffset}}`}`;
    /* side / align / offset은 position이 popper일 때만 적용되므로 그때만 표시 */
    const contentAttrs = `${formatProps(['position'])}${position === 'popper' ? `${formatProps(['side', 'align'])}${offsetAttrs}` : ''}`;
    const itemLines = [
      '{items.map((item) => (',
      `  <SelectItem key={item.value} value={item.value}${disabledItem ? ' disabled={item.disabled}' : ''}>`,
      '    {item.label}',
      '  </SelectItem>',
      '))}',
    ];
    const groupLines = [
      '<SelectGroup>',
      ...(label ? ['  <SelectLabel>{group.label}</SelectLabel>'] : []),
      ...itemLines.map((line) => `  ${line.replace('{items.map', '{group.items.map')}`),
      '</SelectGroup>',
    ];
    /* 그룹 사이 구분선을 넣을 때만 Fragment로 감싸 구분선과 그룹을 함께 반환 */
    const list = !group
      ? itemLines
      : separator
        ? [
            '{groups.map((group, index) => (',
            '  <Fragment key={group.label}>',
            '    {index > 0 && <SelectSeparator />}',
            ...groupLines.map((line) => `    ${line}`),
            '  </Fragment>',
            '))}',
          ]
        : [
            '{groups.map((group) => (',
            ...groupLines.map((line, index) => `  ${index === 0 ? '<SelectGroup key={group.label}>' : line}`),
            '))}',
          ];
    const components = [
      'Select',
      'SelectContent',
      ...(group ? ['SelectGroup'] : []),
      'SelectItem',
      ...(group && label ? ['SelectLabel'] : []),
      ...(group && separator ? ['SelectSeparator'] : []),
      'SelectTrigger',
      'SelectValue',
    ];

    return [
      ...(group && separator ? [`import { Fragment } from 'react';`] : []),
      'import {',
      ...components.map((name) => `  ${name},`),
      `} from '@/components/ui/select';`,
      '',
      ...data,
      '',
      `<Select${defaultValue ? ` defaultValue="${DEFAULT_VALUE}"` : ''}${formatProps(['defaultOpen', 'disabled'])}>`,
      `  <SelectTrigger${formatProps(['size', 'aria-invalid'])} className="w-48">`,
      `    <SelectValue placeholder="${PLACEHOLDER}" />`,
      '  </SelectTrigger>',
      `  <SelectContent${contentAttrs}>`,
      ...list.map((line) => `    ${line}`),
      '  </SelectContent>',
      '</Select>',
    ].join('\n');
  },
});
