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

type Item = { label: string; icon: LucideIcon; iconName: string; shortcut?: string };

const GROUPS: { heading: string; items: Item[] }[] = [
  {
    heading: '추천',
    items: [
      { label: '캘린더', icon: CalendarIcon, iconName: 'CalendarIcon' },
      { label: '이모지 검색', icon: SmileIcon, iconName: 'SmileIcon' },
      { label: '계산기', icon: CalculatorIcon, iconName: 'CalculatorIcon' },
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

/* group을 끄면 그룹 없이 한 목록으로 표시 */
const FLAT_ITEMS = GROUPS.flatMap((group) => group.items);
/* defaultValue를 켰을 때 처음 강조할 항목 (항목의 value를 지정하지 않으면 표시된 글자가 value가 됨) */
const DEFAULT_VALUE = '이모지 검색';
/* checked를 켰을 때 체크 아이콘을 표시할 항목 (단축키가 있는 항목에는 체크 아이콘이 표시되지 않음) */
const CHECKED_ITEM = '캘린더';
/* disabled를 켰을 때 비활성화할 항목 */
const DISABLED_ITEM = '계산기';

/* 목록 구성 (example 탭의 값 + 항목의 disabled) */
type ContentOptions = {
  input: boolean;
  empty: boolean;
  group: boolean;
  heading: boolean;
  separator: boolean;
  icon: boolean;
  shortcut: boolean;
  checked: boolean;
  disabled: boolean;
};

/* 검색 입력 + 항목 목록 (inline / dialog 공통) */
const CommandContent = ({
  input,
  empty,
  group: grouped,
  heading,
  separator,
  icon,
  shortcut,
  checked,
  disabled,
}: ContentOptions) => {
  const renderItem = (item: Item) => (
    <CommandItem
      key={item.label}
      disabled={disabled && item.label === DISABLED_ITEM}
      data-checked={checked && item.label === CHECKED_ITEM}
      onSelect={() => {}}
    >
      {icon && <item.icon />}
      <span>{item.label}</span>
      {shortcut && item.shortcut && <CommandShortcut>{item.shortcut}</CommandShortcut>}
    </CommandItem>
  );

  return (
    <>
      {input && <CommandInput placeholder={PLACEHOLDER} />}
      <CommandList>
        {empty && <CommandEmpty>검색 결과가 없습니다.</CommandEmpty>}
        {grouped
          ? GROUPS.map((group, index) => (
              <Fragment key={group.heading}>
                {separator && index > 0 && <CommandSeparator />}
                {/* heading이 없으면 그룹을 구분할 value가 필요 */}
                <CommandGroup {...(heading ? { heading: group.heading } : { value: group.heading })}>
                  {group.items.map(renderItem)}
                </CommandGroup>
              </Fragment>
            ))
          : FLAT_ITEMS.map(renderItem)}
      </CommandList>
    </>
  );
};

/* Command(Root)에 그대로 전달하는 props */
type RootProps = { shouldFilter: boolean; disablePointerSelection: boolean; defaultValue?: string };

/*
 * 값이 바뀌면 Command를 다시 마운트하기 위한 key
 * - defaultValue: 처음 렌더링될 때만 적용됨
 * - disablePointerSelection: 항목이 다시 렌더링되어야 적용됨
 * - input: 검색창을 꺼도 입력했던 검색어로 걸러진 상태가 남음
 */
const getRootKey = ({ defaultValue, disablePointerSelection }: RootProps, { input }: ContentOptions) =>
  `${defaultValue}-${disablePointerSelection}-${input}`;

/* dialog 모드에서 열림 상태를 관리하기 위한 미리보기 컴포넌트 */
const CommandDialogPreview = ({
  rootProps,
  content,
  ...dialogProps
}: {
  rootProps: RootProps;
  modal: boolean;
  showCloseButton: boolean;
  content: ContentOptions;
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
        <Command key={getRootKey(rootProps, content)} {...rootProps}>
          <CommandContent {...content} />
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
    /* 처음 강조되는 항목 (켜면 DEFAULT_VALUE, 끄면 첫 번째 항목) */
    defaultValue: {
      type: 'boolean',
      defaultValue: false,
    },
    shouldFilter: {
      type: 'boolean',
      defaultValue: true,
      disabled: { when: (values) => values.input !== true },
    },
    /* 켜면 마우스를 올려도 강조되지 않고 방향키로 이동한 항목만 강조 (클릭 실행은 그대로 가능) */
    disablePointerSelection: {
      type: 'boolean',
      defaultValue: false,
    },
    /* CommandItem의 disabled (전체 disabled는 없고 항목별로만 가능) */
    disabled: { type: 'boolean', defaultValue: false },
    showCloseButton: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.mode !== 'dialog' },
    },

    /* list: 목록 위 검색창(CommandInput)과 검색 결과가 없을 때 문구(CommandEmpty) */
    input: { type: 'boolean', defaultValue: true, group: 'list' },
    empty: {
      type: 'boolean',
      defaultValue: true,
      group: 'list',
      /* 검색으로 항목이 모두 걸러졌을 때만 표시되므로 검색창과 필터링이 필요 */
      disabled: { when: (values) => values.input !== true || values.shouldFilter !== true },
    },

    /* group: 항목 묶음 (CommandGroup, 끄면 한 목록)과 제목 / 구분선 */
    group: { type: 'boolean', defaultValue: true, group: 'group' },
    heading: {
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

    /* item: 항목 안에 넣는 예시 구성 (CommandItem) */
    icon: { type: 'boolean', defaultValue: true, group: 'item' },
    shortcut: {
      type: 'boolean',
      defaultValue: true,
      group: 'item',
    },
    checked: { type: 'boolean', defaultValue: false, group: 'item' },
  },

  render: ({ mode, modal, showCloseButton, defaultValue, shouldFilter, disablePointerSelection, ...content }) => {
    const rootProps = {
      shouldFilter,
      disablePointerSelection,
      defaultValue: defaultValue ? DEFAULT_VALUE : undefined,
    };

    return mode === 'dialog' ? (
      <CommandDialogPreview rootProps={rootProps} modal={modal} showCloseButton={showCloseButton} content={content} />
    ) : (
      <Command key={getRootKey(rootProps, content)} {...rootProps} className="max-w-sm rounded-lg border">
        <CommandContent {...content} />
      </Command>
    );
  },

  code: (
    { mode, defaultValue, disabled, input, empty, group, heading, separator, icon, shortcut, checked },
    formatProps,
  ) => {
    const commandProps = `${defaultValue ? ` defaultValue="${DEFAULT_VALUE}"` : ''}${formatProps(['shouldFilter', 'disablePointerSelection'])}`;
    const hasSeparator = group && separator;
    const isDialog = mode === 'dialog';
    const indent = isDialog ? '        ' : '';
    const icons = icon ? FLAT_ITEMS.map((item) => item.iconName).sort() : [];
    const components = [
      'Command',
      ...(isDialog ? ['CommandDialog'] : []),
      ...(empty ? ['CommandEmpty'] : []),
      ...(group ? ['CommandGroup'] : []),
      ...(input ? ['CommandInput'] : []),
      'CommandItem',
      'CommandList',
      ...(hasSeparator ? ['CommandSeparator'] : []),
      ...(shortcut ? ['CommandShortcut'] : []),
    ];
    const formatItems = (items: Item[]) =>
      formatDataArray(
        'items',
        items.map((item) => ({
          label: item.label,
          icon: icon ? raw(item.iconName) : undefined,
          shortcut: shortcut ? item.shortcut : undefined,
          checked: (checked && item.label === CHECKED_ITEM) || undefined,
          disabled: (disabled && item.label === DISABLED_ITEM) || undefined,
        })),
      );
    /* 그룹이면 그룹마다 heading과 항목 배열, 아니면 항목 배열 (항목의 아이콘은 컴포넌트를 그대로 지정) */
    const itemType = `{ label: string;${icon ? ' icon: LucideIcon;' : ''}${shortcut ? ' shortcut?: string;' : ''}${checked ? ' checked?: boolean;' : ''}${disabled ? ' disabled?: boolean;' : ''} }`;
    /* 일부 항목에만 있는 속성이 있으면 그룹마다 항목 타입이 달라지므로 타입 지정 */
    const needsType = group && (shortcut || checked || disabled);
    const data = group
      ? [
          ...(needsType ? [`type Item = ${itemType.replace('; }', ' }')};`, ''] : []),
          needsType ? 'const groups: { heading: string; items: Item[] }[] = [' : 'const groups = [',
          ...GROUPS.flatMap((item) => [
            '  {',
            `    heading: '${item.heading}',`,
            '    items: [',
            ...formatItems(item.items)
              .slice(1, -1)
              .map((line) => `    ${line}`),
            '    ],',
            '  },',
          ]),
          '];',
        ]
      : formatItems(FLAT_ITEMS);
    const itemProps = `${disabled ? ' disabled={item.disabled}' : ''}${checked ? ' data-checked={item.checked}' : ''}`;
    const mapLines = [
      `{${group ? 'group.items' : 'items'}.map((item) => (`,
      `  <CommandItem key={item.label}${itemProps} onSelect={() => {}}>`,
      ...(icon ? ['    <item.icon />'] : []),
      '    <span>{item.label}</span>',
      ...(shortcut ? ['    {item.shortcut && <CommandShortcut>{item.shortcut}</CommandShortcut>}'] : []),
      '  </CommandItem>',
      '))}',
    ];
    /* heading이 없으면 그룹을 구분할 value 지정 */
    const groupProp = heading ? 'heading={group.heading}' : 'value={group.heading}';
    /* 구분선이 있으면 Fragment로 감싸 그룹 사이에 CommandSeparator 표시, 없으면 CommandGroup에 key 지정 */
    const listLines = !group
      ? mapLines
      : hasSeparator
        ? [
            '{groups.map((group, index) => (',
            '  <Fragment key={group.heading}>',
            '    {index > 0 && <CommandSeparator />}',
            `    <CommandGroup ${groupProp}>`,
            ...mapLines.map((line) => `      ${line}`),
            '    </CommandGroup>',
            '  </Fragment>',
            '))}',
          ]
        : [
            '{groups.map((group) => (',
            `  <CommandGroup key={group.heading} ${groupProp}>`,
            ...mapLines.map((line) => `    ${line}`),
            '  </CommandGroup>',
            '))}',
          ];
    const command = [
      isDialog ? `<Command${commandProps}>` : `<Command${commandProps} className="max-w-sm rounded-lg border">`,
      ...(input ? [`  <CommandInput placeholder="${PLACEHOLDER}" />`] : []),
      '  <CommandList>',
      ...(empty ? ['    <CommandEmpty>검색 결과가 없습니다.</CommandEmpty>'] : []),
      ...listLines.map((line) => `    ${line}`),
      '  </CommandList>',
      '</Command>',
    ].map((line) => indent + line);

    const reactImports = [...(hasSeparator ? ['Fragment'] : []), ...(isDialog ? ['useState'] : [])];

    return [
      ...(reactImports.length ? [`import { ${reactImports.join(', ')} } from 'react';`] : []),
      ...(icons.length
        ? [`import { ${[...icons, ...(needsType ? ['type LucideIcon'] : [])].join(', ')} } from 'lucide-react';`]
        : []),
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
