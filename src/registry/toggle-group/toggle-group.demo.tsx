import { BoldIcon, ItalicIcon, UnderlineIcon } from 'lucide-react';
import { definePlayground } from '@/lib/playground';
import { ToggleGroup, ToggleGroupItem } from './toggle-group';

const ITEMS = [
  { value: 'bold', label: 'Toggle bold', icon: BoldIcon, iconName: 'BoldIcon' },
  { value: 'italic', label: 'Toggle italic', icon: ItalicIcon, iconName: 'ItalicIcon' },
  { value: 'underline', label: 'Toggle underline', icon: UnderlineIcon, iconName: 'UnderlineIcon' },
];

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'ToggleGroup',
  importPath: '@/components/ui/toggle-group',
  controls: {
    /* single: 하나만 켜짐, multiple: 여러 개 동시에 켜짐 */
    type: { type: 'select', options: ['single', 'multiple'], defaultValue: 'multiple' },
    /* 처음 켜져 있는 항목 (single은 문자열, multiple은 배열로 전달 / 상태를 직접 관리할 때는 value + onValueChange 사용) */
    defaultValue: { type: 'select', options: ['none', 'bold', 'italic', 'underline'], defaultValue: 'none' },
    variant: { type: 'select', options: ['default', 'outline'], defaultValue: 'default' },
    size: { type: 'select', options: ['default', 'sm', 'lg'], defaultValue: 'default' },
    /* 항목 사이 간격 (0이면 항목이 붙어서 하나의 버튼 묶음처럼 표시) */
    spacing: { type: 'select', options: ['0', '1', '2', '4'], defaultValue: '2' },
    orientation: { type: 'select', options: ['horizontal', 'vertical'], defaultValue: 'horizontal' },
    disabled: { type: 'boolean', defaultValue: false },
    /* 방향키로 이동할 때 마지막 항목에서 첫 항목으로 순환 */
    loop: { type: 'boolean', defaultValue: true },
    /* 글자 방향 (rtl이면 항목 순서와 방향키 동작이 좌우 반전) */
    dir: { type: 'select', options: ['ltr', 'rtl'], defaultValue: 'ltr' },
  },

  render: ({ type, defaultValue, variant, size, spacing, orientation, disabled, loop, dir }) => {
    const items = ITEMS.map(({ value, label, icon: Icon }) => (
      <ToggleGroupItem key={value} value={value} aria-label={label}>
        <Icon />
      </ToggleGroupItem>
    ));
    const props = { variant, size, spacing: Number(spacing), orientation, disabled, loop, dir };
    const value = defaultValue === 'none' ? undefined : defaultValue;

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

  code: ({ type, defaultValue, spacing }, formatProps) => {
    const icons = ITEMS.map((item) => item.iconName).join(', ');
    const items = ITEMS.flatMap((item) => [
      `  <ToggleGroupItem value="${item.value}" aria-label="${item.label}">`,
      `    <${item.iconName} />`,
      '  </ToggleGroupItem>',
    ]);
    /* spacing은 숫자 prop이므로 직접 출력 (기본값 2) */
    const spacingAttr = spacing === '2' ? '' : ` spacing={${spacing}}`;
    /* defaultValue는 type에 따라 문자열 / 배열로 직접 출력 */
    const defaultValueAttr =
      defaultValue === 'none'
        ? ''
        : type === 'single'
          ? ` defaultValue="${defaultValue}"`
          : ` defaultValue={['${defaultValue}']}`;

    return [
      `import { ${icons} } from 'lucide-react';`,
      `import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';`,
      '',
      `<ToggleGroup type="${type}"${defaultValueAttr}${formatProps(['variant', 'size'])}${spacingAttr}${formatProps(['orientation', 'disabled', 'loop', 'dir'])}>`,
      ...items,
      '</ToggleGroup>',
    ].join('\n');
  },
});
