import { BoldIcon, ItalicIcon, UnderlineIcon } from 'lucide-react';
import { definePlayground, formatDataArray, raw } from '@/lib/playground';
import { ToggleGroup, ToggleGroupItem } from './toggle-group';

const ITEMS = [
  { value: 'bold', label: '굵게', icon: BoldIcon, iconName: 'BoldIcon' },
  { value: 'italic', label: '기울임꼴', icon: ItalicIcon, iconName: 'ItalicIcon' },
  { value: 'underline', label: '밑줄', icon: UnderlineIcon, iconName: 'UnderlineIcon' },
];
/* defaultValue를 켰을 때 처음 선택되어 있는 항목 */
const DEFAULT_VALUE = ITEMS[0].value;

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'ToggleGroup',
  importPath: '@/components/ui/toggle-group',
  controls: {
    /* basic: ToggleGroup / ToggleGroupItem의 props */
    variant: {
      type: 'select',
      options: ['default', 'outline'],
      defaultValue: 'default',
    },
    size: {
      type: 'select',
      options: ['default', 'sm', 'lg'],
      defaultValue: 'default',
    },
    spacing: {
      type: 'select',
      options: ['0', '1', '2', '4'],
      defaultValue: '2',
      unit: '×4px',
    },
    orientation: {
      type: 'select',
      options: ['horizontal', 'vertical'],
      defaultValue: 'horizontal',
    },
    type: {
      type: 'select',
      options: ['single', 'multiple'],
      defaultValue: 'multiple',
    },
    /* 처음 선택되어 있는 항목 (켜면 DEFAULT_VALUE, 끄면 선택 없음) */
    defaultValue: {
      type: 'boolean',
      defaultValue: false,
    },
    disabled: { type: 'boolean', defaultValue: false },
    /* 마지막 항목만 비활성화 (ToggleGroupItem의 disabled) */
    disabledItem: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.disabled === true },
    },

    /* icon: 항목 표시 방식 예시 */
    icon: {
      type: 'boolean',
      defaultValue: true,
      group: 'icon',
    },
  },

  render: ({ type, defaultValue, variant, size, spacing, orientation, disabled, disabledItem, icon }) => {
    const items = ITEMS.map((item, index) => {
      const itemDisabled = disabledItem && index === ITEMS.length - 1;

      return icon ? (
        <ToggleGroupItem key={item.value} value={item.value} aria-label={item.label} disabled={itemDisabled}>
          <item.icon />
        </ToggleGroupItem>
      ) : (
        <ToggleGroupItem key={item.value} value={item.value} disabled={itemDisabled}>
          {item.label}
        </ToggleGroupItem>
      );
    });
    const props = { variant, size, spacing: Number(spacing), orientation, disabled };
    const value = defaultValue ? DEFAULT_VALUE : undefined;

    /* type에 따라 값 형태(string / string[])가 달라지고, defaultValue는 처음 렌더링될 때만 적용되므로 key로 다시 마운트 */
    return type === 'single' ? (
      <ToggleGroup key={`single-${defaultValue}`} type="single" defaultValue={value} {...props}>
        {items}
      </ToggleGroup>
    ) : (
      <ToggleGroup
        key={`multiple-${defaultValue}`}
        type="multiple"
        defaultValue={value ? [value] : undefined}
        {...props}
      >
        {items}
      </ToggleGroup>
    );
  },

  code: ({ type, defaultValue, spacing, disabledItem, icon }, formatProps) => {
    const icons = ITEMS.map((item) => item.iconName).join(', ');
    /* 아이콘은 컴포넌트이므로 따옴표 없이 표시, 마지막 항목 비활성화는 데이터의 disabled로 지정 */
    const items = ITEMS.map((item, index) => ({
      value: item.value,
      label: item.label,
      icon: icon ? raw(item.iconName) : undefined,
      disabled: disabledItem && index === ITEMS.length - 1 ? true : undefined,
    }));
    const itemDisabledAttr = disabledItem ? ' disabled={item.disabled}' : '';
    /* spacing은 숫자 prop이므로 직접 출력 (기본값 2) */
    const spacingAttr = spacing === '2' ? '' : ` spacing={${spacing}}`;
    /* defaultValue는 type에 따라 문자열 / 배열로 직접 출력 */
    const defaultValueAttr = !defaultValue
      ? ''
      : type === 'single'
        ? ` defaultValue="${DEFAULT_VALUE}"`
        : ` defaultValue={['${DEFAULT_VALUE}']}`;

    return [
      ...(icon ? [`import { ${icons} } from 'lucide-react';`] : []),
      `import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';`,
      '',
      ...formatDataArray('items', items),
      '',
      `<ToggleGroup type="${type}"${defaultValueAttr}${formatProps(['variant', 'size'])}${spacingAttr}${formatProps(['orientation', 'disabled'])}>`,
      '  {items.map((item) => (',
      ...(icon
        ? [
            `    <ToggleGroupItem key={item.value} value={item.value} aria-label={item.label}${itemDisabledAttr}>`,
            '      <item.icon />',
            '    </ToggleGroupItem>',
          ]
        : [
            `    <ToggleGroupItem key={item.value} value={item.value}${itemDisabledAttr}>`,
            '      {item.label}',
            '    </ToggleGroupItem>',
          ]),
      '  ))}',
      '</ToggleGroup>',
    ].join('\n');
  },
});
