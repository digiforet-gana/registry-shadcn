import { useState } from 'react';
import { CreditCardIcon, type LucideIcon, SettingsIcon, UserIcon } from 'lucide-react';
import { definePlayground, formatDataArray, raw } from '@/lib/playground';
import { Button } from '../button/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from './dropdown-menu';

type Item = { label: string; shortcut: string; icon?: LucideIcon; iconName?: string };

/* inset 확인용으로 아이콘이 있는 항목과 없는 항목(단축키)을 섞어서 구성 */
const ITEMS: Item[] = [
  { label: '프로필', shortcut: '⇧⌘P', icon: UserIcon, iconName: 'UserIcon' },
  { label: '결제', shortcut: '⌘B', icon: CreditCardIcon, iconName: 'CreditCardIcon' },
  { label: '설정', shortcut: '⌘S', icon: SettingsIcon, iconName: 'SettingsIcon' },
  { label: '단축키', shortcut: '⌘K' },
];
/* disabledItem을 켰을 때 비활성화할 항목 */
const DISABLED_ITEM = '설정';
const SUB_ITEMS = ['이메일', '메시지'];
/* 라디오 그룹 항목 (value는 영어, 화면 문구는 한국어) */
const POSITIONS = [
  { value: 'top', label: '위' },
  { value: 'bottom', label: '아래' },
  { value: 'right', label: '오른쪽' },
];

type Side = 'top' | 'right' | 'bottom' | 'left';
type Align = 'start' | 'center' | 'end';

interface DropdownMenuPreviewProps {
  modal: boolean;
  side: Side;
  align: Align;
  sideOffset: number;
  alignOffset: number;
  variant: 'default' | 'destructive';
  inset: boolean;
  disabled: boolean;
  disabledItem: boolean;
  icon: boolean;
  shortcut: boolean;
  submenu: boolean;
  checkbox: boolean;
  radio: boolean;
  label: boolean;
  separator: boolean;
}

/* 체크 / 라디오 항목의 선택 상태를 관리하기 위한 미리보기 컴포넌트 */
const DropdownMenuPreview = ({
  modal,
  side,
  align,
  sideOffset,
  alignOffset,
  variant,
  inset,
  disabled,
  disabledItem,
  icon,
  shortcut,
  submenu,
  checkbox,
  radio,
  label,
  separator,
}: DropdownMenuPreviewProps) => {
  const [showStatusBar, setShowStatusBar] = useState(true);
  const [showActivityBar, setShowActivityBar] = useState(false);
  const [position, setPosition] = useState('bottom');
  /* inset은 아이콘이 있는 항목과 섞여 있을 때만 의미가 있으므로 icon을 끄면 적용하지 않음 */
  const useInset = icon && inset;

  return (
    <DropdownMenu modal={modal}>
      <DropdownMenuTrigger asChild disabled={disabled}>
        <Button variant="outline">메뉴 열기</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side={side} align={align} sideOffset={sideOffset} alignOffset={alignOffset} className="w-56">
        {label && <DropdownMenuLabel inset={useInset}>내 계정</DropdownMenuLabel>}
        <DropdownMenuGroup>
          {ITEMS.map((item) => (
            /* 아이콘이 없는 항목만 inset으로 들여써서 아이콘 있는 항목과 글자 위치를 맞춤 */
            <DropdownMenuItem
              key={item.label}
              inset={!item.icon && useInset}
              disabled={disabledItem && item.label === DISABLED_ITEM}
              onSelect={() => {}}
            >
              {icon && item.icon && <item.icon />}
              {item.label}
              {shortcut && <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut>}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        {submenu && (
          <>
            {separator && <DropdownMenuSeparator />}
            <DropdownMenuSub>
              <DropdownMenuSubTrigger inset={useInset}>사용자 초대</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                {SUB_ITEMS.map((item) => (
                  <DropdownMenuItem key={item} onSelect={() => {}}>
                    {item}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </>
        )}
        {checkbox && (
          <>
            {separator && <DropdownMenuSeparator />}
            {label && <DropdownMenuLabel inset={useInset}>보기</DropdownMenuLabel>}
            <DropdownMenuGroup>
              <DropdownMenuCheckboxItem inset={useInset} checked={showStatusBar} onCheckedChange={setShowStatusBar}>
                상태 표시줄
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem inset={useInset} checked={showActivityBar} onCheckedChange={setShowActivityBar}>
                활동 표시줄
              </DropdownMenuCheckboxItem>
            </DropdownMenuGroup>
          </>
        )}
        {radio && (
          <>
            {separator && <DropdownMenuSeparator />}
            {label && <DropdownMenuLabel inset={useInset}>패널 위치</DropdownMenuLabel>}
            <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
              {POSITIONS.map((item) => (
                <DropdownMenuRadioItem key={item.value} inset={useInset} value={item.value}>
                  {item.label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </>
        )}
        {separator && <DropdownMenuSeparator />}
        <DropdownMenuItem variant={variant} inset={useInset} onSelect={() => {}}>
          로그아웃
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'DropdownMenu',
  importPath: '@/components/ui/dropdown-menu',
  controls: {
    /* basic: DropdownMenu 패밀리의 props */
    side: {
      type: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      defaultValue: 'bottom',
    },
    sideOffset: {
      type: 'select',
      options: ['0', '4', '8', '16'],
      defaultValue: '4',
      unit: 'px',
    },
    align: {
      type: 'select',
      options: ['start', 'center', 'end'],
      defaultValue: 'start',
    },
    alignOffset: {
      type: 'select',
      options: ['0', '4', '8', '16'],
      defaultValue: '0',
      unit: 'px',
    },
    defaultOpen: { type: 'boolean', defaultValue: false },
    modal: {
      type: 'boolean',
      defaultValue: true,
    },
    /* 로그아웃 항목에 적용 (DropdownMenuItem의 variant) */
    variant: {
      type: 'select',
      options: ['default', 'destructive'],
      defaultValue: 'default',
    },
    inset: {
      type: 'boolean',
      defaultValue: false,
      disabled: {
        when: (values) => values.icon !== true,
      },
    },
    disabled: { type: 'boolean', defaultValue: false },
    disabledItem: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.disabled === true },
    },

    /* item: 메뉴 항목 안에 넣는 예시 구성 (DropdownMenuItem) */
    icon: {
      type: 'boolean',
      defaultValue: true,
      group: 'item',
    },
    shortcut: {
      type: 'boolean',
      defaultValue: true,
      group: 'item',
    },

    /* menu: 메뉴에 추가하는 예시 구성 */
    submenu: {
      type: 'boolean',
      defaultValue: true,
      group: 'menu',
    },
    checkbox: {
      type: 'boolean',
      defaultValue: true,
      group: 'menu',
    },
    radio: {
      type: 'boolean',
      defaultValue: true,
      group: 'menu',
    },
    label: {
      type: 'boolean',
      defaultValue: true,
      group: 'menu',
    },
    separator: {
      type: 'boolean',
      defaultValue: true,
      group: 'menu',
    },
  },

  render: ({ defaultOpen, sideOffset, alignOffset, ...props }) => (
    /* defaultOpen은 처음 렌더링될 때만 적용되므로 key로 다시 생성 */
    <DropdownMenuPreview
      key={String(defaultOpen)}
      sideOffset={Number(sideOffset)}
      alignOffset={Number(alignOffset)}
      {...props}
    />
  ),

  code: (
    {
      variant,
      disabledItem,
      sideOffset,
      alignOffset,
      inset,
      icon,
      shortcut,
      submenu,
      checkbox,
      radio,
      label,
      separator,
    },
    formatProps,
  ) => {
    const useInset = icon && inset;
    const insetProp = useInset ? ' inset' : '';
    const hasState = checkbox || radio;
    const icons = icon ? ITEMS.flatMap((item) => (item.iconName ? [item.iconName] : [])).sort() : [];
    /* 아이콘이 있는 항목은 아이콘 컴포넌트를 데이터로 지정, 설정 항목 비활성화는 데이터의 disabled로 지정 */
    const items = ITEMS.map((item) => ({
      label: item.label,
      icon: icon && item.iconName ? raw(item.iconName) : undefined,
      shortcut: shortcut ? item.shortcut : undefined,
      disabled: disabledItem && item.label === DISABLED_ITEM ? true : undefined,
    }));
    /* sideOffset / alignOffset은 숫자 prop이므로 직접 출력 (기본값 4 / 0) */
    const offsetAttrs = `${sideOffset === '4' ? '' : ` sideOffset={${sideOffset}}`}${alignOffset === '0' ? '' : ` alignOffset={${alignOffset}}`}`;
    const components = [
      'DropdownMenu',
      ...(checkbox ? ['DropdownMenuCheckboxItem'] : []),
      'DropdownMenuContent',
      'DropdownMenuGroup',
      'DropdownMenuItem',
      ...(label ? ['DropdownMenuLabel'] : []),
      ...(radio ? ['DropdownMenuRadioGroup', 'DropdownMenuRadioItem'] : []),
      ...(separator ? ['DropdownMenuSeparator'] : []),
      ...(shortcut ? ['DropdownMenuShortcut'] : []),
      ...(submenu ? ['DropdownMenuSub', 'DropdownMenuSubContent', 'DropdownMenuSubTrigger'] : []),
      'DropdownMenuTrigger',
    ];
    const menu = [
      `<DropdownMenu${formatProps(['defaultOpen', 'modal'])}>`,
      `  <DropdownMenuTrigger asChild${formatProps(['disabled'])}>`,
      '    <Button variant="outline">메뉴 열기</Button>',
      '  </DropdownMenuTrigger>',
      `  <DropdownMenuContent${formatProps(['side', 'align'])}${offsetAttrs} className="w-56">`,
      ...(label ? [`    <DropdownMenuLabel${insetProp}>내 계정</DropdownMenuLabel>`] : []),
      '    <DropdownMenuGroup>',
      '      {items.map((item) => (',
      /* 아이콘이 없는 항목만 inset 지정 */
      `        <DropdownMenuItem key={item.label}${useInset ? ' inset={!item.icon}' : ''}${disabledItem ? ' disabled={item.disabled}' : ''} onSelect={() => {}}>`,
      ...(icon ? ['          {item.icon && <item.icon />}'] : []),
      '          {item.label}',
      ...(shortcut ? ['          <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut>'] : []),
      '        </DropdownMenuItem>',
      '      ))}',
      '    </DropdownMenuGroup>',
      ...(submenu
        ? [
            ...(separator ? ['    <DropdownMenuSeparator />'] : []),
            '    <DropdownMenuSub>',
            `      <DropdownMenuSubTrigger${insetProp}>사용자 초대</DropdownMenuSubTrigger>`,
            '      <DropdownMenuSubContent>',
            '        {subItems.map((item) => (',
            '          <DropdownMenuItem key={item} onSelect={() => {}}>',
            '            {item}',
            '          </DropdownMenuItem>',
            '        ))}',
            '      </DropdownMenuSubContent>',
            '    </DropdownMenuSub>',
          ]
        : []),
      ...(checkbox
        ? [
            ...(separator ? ['    <DropdownMenuSeparator />'] : []),
            ...(label ? [`    <DropdownMenuLabel${insetProp}>보기</DropdownMenuLabel>`] : []),
            '    <DropdownMenuGroup>',
            `      <DropdownMenuCheckboxItem${insetProp} checked={showStatusBar} onCheckedChange={setShowStatusBar}>`,
            '        상태 표시줄',
            '      </DropdownMenuCheckboxItem>',
            `      <DropdownMenuCheckboxItem${insetProp} checked={showActivityBar} onCheckedChange={setShowActivityBar}>`,
            '        활동 표시줄',
            '      </DropdownMenuCheckboxItem>',
            '    </DropdownMenuGroup>',
          ]
        : []),
      ...(radio
        ? [
            ...(separator ? ['    <DropdownMenuSeparator />'] : []),
            ...(label ? [`    <DropdownMenuLabel${insetProp}>패널 위치</DropdownMenuLabel>`] : []),
            '    <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>',
            '      {positions.map((item) => (',
            `        <DropdownMenuRadioItem key={item.value}${insetProp} value={item.value}>`,
            '          {item.label}',
            '        </DropdownMenuRadioItem>',
            '      ))}',
            '    </DropdownMenuRadioGroup>',
          ]
        : []),
      ...(separator ? ['    <DropdownMenuSeparator />'] : []),
      /* 기본값(default)이 아닐 때만 표시 */
      `    <DropdownMenuItem${variant === 'default' ? '' : ` variant="${variant}"`}${insetProp} onSelect={() => {}}>`,
      '      로그아웃',
      '    </DropdownMenuItem>',
      '  </DropdownMenuContent>',
      '</DropdownMenu>',
    ];

    return [
      ...(hasState ? [`import { useState } from 'react';`] : []),
      ...(icons.length ? [`import { ${icons.join(', ')} } from 'lucide-react';`] : []),
      `import { Button } from '@/components/ui/button';`,
      `import {`,
      ...components.map((name) => `  ${name},`),
      `} from '@/components/ui/dropdown-menu';`,
      '',
      ...formatDataArray('items', items),
      ...(submenu ? ['', `const subItems = [${SUB_ITEMS.map((item) => `'${item}'`).join(', ')}];`] : []),
      ...(radio ? ['', ...formatDataArray('positions', POSITIONS)] : []),
      '',
      /* 체크 / 라디오 항목은 선택 상태를 관리해야 하므로 컴포넌트 형태로 표시 */
      ...(hasState
        ? [
            'export const DropdownMenuDemo = () => {',
            ...(checkbox
              ? [
                  '  const [showStatusBar, setShowStatusBar] = useState(true);',
                  '  const [showActivityBar, setShowActivityBar] = useState(false);',
                ]
              : []),
            ...(radio ? [`  const [position, setPosition] = useState('bottom');`] : []),
            '',
            '  return (',
            ...menu.map((line) => `    ${line}`),
            '  );',
            '};',
          ]
        : menu),
    ].join('\n');
  },
});
