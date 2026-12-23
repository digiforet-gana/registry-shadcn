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
import { definePlayground, formatDataArray, raw } from '@/lib/playground';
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

const PLACEHOLDER = '명령어를 입력하거나 검색하세요...';
/* CommandDialog의 화면 낭독기용 제목 / 설명 (sr-only로 화면에는 보이지 않음) */
const DIALOG_TITLE = '명령 팔레트';
const DIALOG_DESCRIPTION = '실행할 명령을 검색하세요...';

type Item = { label: string; icon: LucideIcon; iconName: string; disabled?: boolean; shortcut?: string };

const GROUPS: { heading: string; items: Item[] }[] = [
  {
    heading: '추천',
    items: [
      { label: '캘린더', icon: CalendarIcon, iconName: 'CalendarIcon' },
      { label: '이모지 검색', icon: SmileIcon, iconName: 'SmileIcon' },
      { label: '계산기', icon: CalculatorIcon, iconName: 'CalculatorIcon', disabled: true },
    ],
  },
  {
    heading: '설정',
    items: [
      { label: '프로필', icon: UserIcon, iconName: 'UserIcon', shortcut: '⌘P' },
      { label: '결제', icon: CreditCardIcon, iconName: 'CreditCardIcon', shortcut: '⌘B' },
      { label: '설정', icon: SettingsIcon, iconName: 'SettingsIcon', shortcut: '⌘S' },
    ],
  },
];

/* 예시 구성 (icon / shortcut / separator 탭의 값) */
type ExampleOptions = { icon: boolean; shortcut: boolean; separator: boolean };

/* 검색 입력 + 항목 목록 (inline / dialog 공통) */
const CommandContent = ({ icon, shortcut, separator }: ExampleOptions) => (
  <>
    <CommandInput placeholder={PLACEHOLDER} />
    <CommandList>
      <CommandEmpty>검색 결과가 없습니다.</CommandEmpty>
      {GROUPS.map((group, index) => (
        <Fragment key={group.heading}>
          {separator && index > 0 && <CommandSeparator />}
          <CommandGroup heading={group.heading}>
            {group.items.map((item) => (
              <CommandItem key={item.label} disabled={item.disabled} onSelect={() => {}}>
                {icon && <item.icon />}
                <span>{item.label}</span>
                {shortcut && item.shortcut && <CommandShortcut>{item.shortcut}</CommandShortcut>}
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
  loop,
  shouldFilter,
  example,
  ...dialogProps
}: {
  loop: boolean;
  shouldFilter: boolean;
  modal: boolean;
  showCloseButton: boolean;
  example: ExampleOptions;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        명령 팔레트 열기
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title={DIALOG_TITLE}
        description={DIALOG_DESCRIPTION}
        {...dialogProps}
      >
        <Command loop={loop} shouldFilter={shouldFilter}>
          <CommandContent {...example} />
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
    /* basic: Command 패밀리의 props */
    mode: {
      type: 'select',
      options: ['inline', 'dialog'],
      defaultValue: 'inline',
    },
    modal: {
      type: 'boolean',
      defaultValue: true,
      disabled: { when: (values) => values.mode !== 'dialog' },
    },
    loop: { type: 'boolean', defaultValue: false },
    shouldFilter: {
      type: 'boolean',
      defaultValue: true,
    },
    showCloseButton: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.mode !== 'dialog' },
    },

    /* item: 항목 안에 넣는 예시 구성 (CommandItem) */
    icon: { type: 'boolean', defaultValue: true, group: 'item' },
    shortcut: {
      type: 'boolean',
      defaultValue: true,
      group: 'item',
    },

    /* group: 항목 묶음 사이 구분선 (CommandSeparator) */
    separator: {
      type: 'boolean',
      defaultValue: true,
      group: 'group',
    },
  },

  render: ({ mode, loop, shouldFilter, modal, showCloseButton, icon, shortcut, separator }) => {
    const example = { icon, shortcut, separator };

    return mode === 'dialog' ? (
      <CommandDialogPreview
        loop={loop}
        shouldFilter={shouldFilter}
        modal={modal}
        showCloseButton={showCloseButton}
        example={example}
      />
    ) : (
      <Command loop={loop} shouldFilter={shouldFilter} className="max-w-sm rounded-lg border">
        <CommandContent {...example} />
      </Command>
    );
  },

  code: ({ mode, icon, shortcut, separator }, formatProps) => {
    const commandProps = formatProps(['loop', 'shouldFilter']);
    const isDialog = mode === 'dialog';
    const indent = isDialog ? '        ' : '';
    const icons = icon ? GROUPS.flatMap((group) => group.items.map((item) => item.iconName)).sort() : [];
    const components = [
      'Command',
      ...(isDialog ? ['CommandDialog'] : []),
      'CommandEmpty',
      'CommandGroup',
      'CommandInput',
      'CommandItem',
      'CommandList',
      ...(separator ? ['CommandSeparator'] : []),
      ...(shortcut ? ['CommandShortcut'] : []),
    ];
    /* 그룹 데이터 (그룹마다 heading과 항목 배열, 항목의 아이콘은 컴포넌트를 그대로 지정) */
    const data = [
      'const groups = [',
      ...GROUPS.flatMap((group) => [
        '  {',
        `    heading: '${group.heading}',`,
        '    items: [',
        ...formatDataArray(
          'items',
          group.items.map((item) => ({
            label: item.label,
            icon: icon ? raw(item.iconName) : undefined,
            shortcut: shortcut ? item.shortcut : undefined,
            disabled: item.disabled,
          })),
        )
          .slice(1, -1)
          .map((line) => `    ${line}`),
        '    ],',
        '  },',
      ]),
      '];',
    ];
    const itemLines = [
      '<CommandGroup heading={group.heading}>',
      '  {group.items.map((item) => (',
      '    <CommandItem key={item.label} disabled={item.disabled} onSelect={() => {}}>',
      ...(icon ? ['      <item.icon />'] : []),
      '      <span>{item.label}</span>',
      ...(shortcut ? ['      {item.shortcut && <CommandShortcut>{item.shortcut}</CommandShortcut>}'] : []),
      '    </CommandItem>',
      '  ))}',
      '</CommandGroup>',
    ];
    /* 구분선이 있으면 Fragment로 감싸 그룹 사이에 CommandSeparator 표시, 없으면 CommandGroup에 key 지정 */
    const groupLines = separator
      ? [
          '    {groups.map((group, index) => (',
          '      <Fragment key={group.heading}>',
          '        {index > 0 && <CommandSeparator />}',
          ...itemLines.map((line) => `        ${line}`),
          '      </Fragment>',
          '    ))}',
        ]
      : [
          '    {groups.map((group) => (',
          ...itemLines.map(
            (line, index) =>
              `      ${index === 0 ? '<CommandGroup key={group.heading} heading={group.heading}>' : line}`,
          ),
          '    ))}',
        ];
    const command = [
      isDialog ? `<Command${commandProps}>` : `<Command${commandProps} className="max-w-sm rounded-lg border">`,
      `  <CommandInput placeholder="${PLACEHOLDER}" />`,
      '  <CommandList>',
      '    <CommandEmpty>검색 결과가 없습니다.</CommandEmpty>',
      ...groupLines,
      '  </CommandList>',
      '</Command>',
    ].map((line) => indent + line);

    const reactImports = [...(separator ? ['Fragment'] : []), ...(isDialog ? ['useState'] : [])];

    return [
      ...(reactImports.length ? [`import { ${reactImports.join(', ')} } from 'react';`] : []),
      ...(icons.length ? [`import { ${icons.join(', ')} } from 'lucide-react';`] : []),
      ...(isDialog ? [`import { Button } from '@/components/ui/button';`] : []),
      `import {`,
      ...components.map((name) => `  ${name},`),
      `} from '@/components/ui/command';`,
      '',
      ...data,
      '',
      ...(isDialog
        ? [
            /* 열림 상태를 관리하므로 컴포넌트 형태로 표시 */
            'export const CommandDemo = () => {',
            '  const [open, setOpen] = useState(false);',
            '',
            '  return (',
            '    <>',
            '      <Button variant="outline" onClick={() => setOpen(true)}>',
            '        명령 팔레트 열기',
            '      </Button>',
            /* title / description은 화면 낭독기용으로 설정 가능하다는 것을 보여주기 위해 항상 표시 */
            '      <CommandDialog',
            '        open={open}',
            '        onOpenChange={setOpen}',
            `        title="${DIALOG_TITLE}"`,
            `        description="${DIALOG_DESCRIPTION}"`,
            ...formatProps(['modal', 'showCloseButton'])
              .split(' ')
              .filter(Boolean)
              .map((prop) => `        ${prop}`),
            '      >',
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
