import { Fragment, useState } from 'react';
import {
  CalculatorIcon,
  CalendarIcon,
  CreditCardIcon,
  type LucideIcon,
  SettingsIcon,
  SmileIcon,
  UserIcon,
} from 'lucide-react';
import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from './command';

type Item = { label: string; icon: LucideIcon; iconName: string; disabled?: boolean; shortcut?: string };

const GROUPS: { heading: string; items: Item[] }[] = [
  {
    heading: 'Suggestions',
    items: [
      { label: 'Calendar', icon: CalendarIcon, iconName: 'CalendarIcon' },
      { label: 'Search Emoji', icon: SmileIcon, iconName: 'SmileIcon' },
      { label: 'Calculator', icon: CalculatorIcon, iconName: 'CalculatorIcon', disabled: true },
    ],
  },
  {
    heading: 'Settings',
    items: [
      { label: 'Profile', icon: UserIcon, iconName: 'UserIcon', shortcut: '⌘P' },
      { label: 'Billing', icon: CreditCardIcon, iconName: 'CreditCardIcon', shortcut: '⌘B' },
      { label: 'Settings', icon: SettingsIcon, iconName: 'SettingsIcon', shortcut: '⌘S' },
    ],
  },
];

/* 검색 입력 + 항목 목록 (inline / dialog 공통) */
const CommandContent = ({ placeholder, shortcut }: { placeholder: string; shortcut: boolean }) => (
  <>
    <CommandInput placeholder={placeholder} />
    <CommandList>
      <CommandEmpty>No results found.</CommandEmpty>
      {GROUPS.map((group, index) => (
        <Fragment key={group.heading}>
          {index > 0 && <CommandSeparator />}
          <CommandGroup heading={group.heading}>
            {group.items.map(({ label, icon: Icon, disabled, shortcut: keys }) => (
              <CommandItem key={label} disabled={disabled} onSelect={() => {}}>
                <Icon />
                <span>{label}</span>
                {shortcut && keys && <CommandShortcut>{keys}</CommandShortcut>}
              </CommandItem>
            ))}
          </CommandGroup>
        </Fragment>
      ))}
    </CommandList>
  </>
);

/* dialog 모드에서 열림 상태를 관리하기 위한 미리보기 컴포넌트 */
const CommandDialogPreview = ({
  placeholder,
  shortcut,
  loop,
  shouldFilter,
  ...dialogProps
}: {
  placeholder: string;
  shortcut: boolean;
  loop: boolean;
  shouldFilter: boolean;
  title: string;
  description: string;
  modal: boolean;
  showCloseButton: boolean;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open Command
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} {...dialogProps}>
        <Command loop={loop} shouldFilter={shouldFilter}>
          <CommandContent placeholder={placeholder} shortcut={shortcut} />
        </Command>
      </CommandDialog>
    </>
  );
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Command',
  importPath: '@/components/ui/command',
  controls: {
    /* inline: 화면에 바로 표시, dialog: 버튼을 눌러 팝업으로 표시 (CommandDialog) */
    mode: { type: 'select', options: ['inline', 'dialog'], defaultValue: 'inline' },
    placeholder: { type: 'text', defaultValue: 'Type a command or search...' },
    /* 항목 우측 단축키 표시 (CommandShortcut) */
    shortcut: { type: 'boolean', defaultValue: true },
    /* 키보드 방향키로 마지막 항목에서 처음 항목으로 순환 이동 (Command의 loop) */
    loop: { type: 'boolean', defaultValue: false },
    /* 입력한 검색어로 항목 자동 필터링 (끄면 모든 항목이 그대로 표시됨, 서버 검색 등 직접 필터링할 때 사용) */
    shouldFilter: { type: 'boolean', defaultValue: true },
    /* 화면 낭독기용 제목 / 설명 (화면에는 보이지 않음, dialog 모드일 때만 적용) */
    title: { type: 'text', defaultValue: 'Command Palette' },
    description: { type: 'text', defaultValue: 'Search for a command to run...' },
    /* 열려 있는 동안 바깥 요소와 상호작용 차단 (dialog 모드일 때만 적용) */
    modal: { type: 'boolean', defaultValue: true },
    /* CommandDialog 우측 상단 X 버튼 (dialog 모드일 때만 적용, 기본값 false) */
    showCloseButton: { type: 'boolean', defaultValue: false },
  },

  render: ({ mode, placeholder, shortcut, loop, shouldFilter, ...dialogProps }) =>
    mode === 'dialog' ? (
      <CommandDialogPreview
        placeholder={placeholder}
        shortcut={shortcut}
        loop={loop}
        shouldFilter={shouldFilter}
        {...dialogProps}
      />
    ) : (
      <Command loop={loop} shouldFilter={shouldFilter} className="max-w-sm rounded-lg border">
        <CommandContent placeholder={placeholder} shortcut={shortcut} />
      </Command>
    ),

  code: ({ mode, placeholder, shortcut }, formatProps) => {
    const commandProps = formatProps(['loop', 'shouldFilter']);
    const isDialog = mode === 'dialog';
    const indent = isDialog ? '        ' : '';
    const icons = GROUPS.flatMap((group) => group.items.map((item) => item.iconName)).sort();
    const components = [
      'Command',
      ...(isDialog ? ['CommandDialog'] : []),
      'CommandEmpty',
      'CommandGroup',
      'CommandInput',
      'CommandItem',
      'CommandList',
      'CommandSeparator',
      ...(shortcut ? ['CommandShortcut'] : []),
    ];
    const groups = GROUPS.flatMap((group, index) => [
      ...(index > 0 ? ['    <CommandSeparator />'] : []),
      `    <CommandGroup heading="${group.heading}">`,
      ...group.items.flatMap((item) => [
        `      <CommandItem${item.disabled ? ' disabled' : ''} onSelect={() => {}}>`,
        `        <${item.iconName} />`,
        `        <span>${item.label}</span>`,
        ...(shortcut && item.shortcut ? [`        <CommandShortcut>${item.shortcut}</CommandShortcut>`] : []),
        '      </CommandItem>',
      ]),
      '    </CommandGroup>',
    ]);
    const command = [
      isDialog ? `<Command${commandProps}>` : `<Command${commandProps} className="max-w-sm rounded-lg border">`,
      `  <CommandInput placeholder="${placeholder}" />`,
      '  <CommandList>',
      '    <CommandEmpty>No results found.</CommandEmpty>',
      ...groups,
      '  </CommandList>',
      '</Command>',
    ].map((line) => indent + line);

    return [
      ...(isDialog ? [`import { useState } from 'react';`] : []),
      `import { ${icons.join(', ')} } from 'lucide-react';`,
      ...(isDialog ? [`import { Button } from '@/components/ui/button';`] : []),
      `import {`,
      ...components.map((name) => `  ${name},`),
      `} from '@/components/ui/command';`,
      '',
      ...(isDialog
        ? [
            /* 열림 상태를 관리하므로 컴포넌트 형태로 표시 */
            'export const CommandDialogDemo = () => {',
            '  const [open, setOpen] = useState(false);',
            '',
            '  return (',
            '    <>',
            '      <Button variant="outline" onClick={() => setOpen(true)}>',
            '        Open Command',
            '      </Button>',
            `      <CommandDialog open={open} onOpenChange={setOpen}${formatProps(['title', 'description', 'modal', 'showCloseButton'])}>`,
            ...command,
            '      </CommandDialog>',
            '    </>',
            '  );',
            '};',
          ]
        : command),
    ].join('\n');
  },
});
