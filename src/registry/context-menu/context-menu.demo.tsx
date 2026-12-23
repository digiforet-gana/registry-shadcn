import { useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, type LucideIcon, RotateCwIcon } from 'lucide-react';
import { definePlayground, formatDataArray, raw } from '@/lib/playground';
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from './context-menu';

type Item = { label: string; shortcut: string; icon?: LucideIcon; iconName?: string; disabled?: boolean };

/* inset 확인용으로 아이콘이 있는 항목과 없는 항목(인쇄...)을 섞어서 구성 */
const ITEMS: Item[] = [
  { label: '뒤로', shortcut: '⌘[', icon: ArrowLeftIcon, iconName: 'ArrowLeftIcon' },
  { label: '앞으로', shortcut: '⌘]', icon: ArrowRightIcon, iconName: 'ArrowRightIcon', disabled: true },
  { label: '새로고침', shortcut: '⌘R', icon: RotateCwIcon, iconName: 'RotateCwIcon' },
  { label: '인쇄...', shortcut: '⌘P' },
];
const SUB_ITEMS = ['페이지 저장...', '바로가기 만들기...', '창 이름 지정...'];
/* 라디오 그룹 항목 (value는 영어, 화면 문구는 한국어) */
const PEOPLE = [
  { value: 'minjun', label: '김민준' },
  { value: 'seoyeon', label: '이서연' },
];

type PreviewProps = {
  modal: boolean;
  disabled: boolean;
  side: 'top' | 'right' | 'bottom' | 'left';
  align: 'start' | 'center' | 'end';
  sideOffset: string;
  alignOffset: string;
  loop: boolean;
  inset: boolean;
  icon: boolean;
  shortcut: boolean;
  submenu: boolean;
  checkbox: boolean;
  radio: boolean;
};

/* 체크 / 라디오 항목의 선택 상태를 관리하기 위한 미리보기 컴포넌트 */
const ContextMenuPreview = ({
  modal,
  disabled,
  side,
  align,
  sideOffset,
  alignOffset,
  loop,
  inset,
  icon,
  shortcut,
  submenu,
  checkbox,
  radio,
}: PreviewProps) => {
  const [showBookmarks, setShowBookmarks] = useState(true);
  const [showFullUrls, setShowFullUrls] = useState(false);
  const [person, setPerson] = useState(PEOPLE[0].value);
  /* inset은 아이콘이 있는 항목과 섞여 있을 때만 의미가 있으므로 icon을 끄면 적용하지 않음 */
  const useInset = icon && inset;

  return (
    <ContextMenu modal={modal}>
      <ContextMenuTrigger
        disabled={disabled}
        className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm"
      >
        여기를 우클릭하세요
      </ContextMenuTrigger>
      <ContextMenuContent
        side={side}
        align={align}
        sideOffset={Number(sideOffset)}
        alignOffset={Number(alignOffset)}
        loop={loop}
        className="w-52"
      >
        {ITEMS.map((item) => (
          /* 아이콘이 없는 항목만 inset으로 들여써서 아이콘 있는 항목과 글자 위치를 맞춤 */
          <ContextMenuItem key={item.label} inset={!item.icon && useInset} disabled={item.disabled} onSelect={() => {}}>
            {icon && item.icon && <item.icon />}
            {item.label}
            {shortcut && <ContextMenuShortcut>{item.shortcut}</ContextMenuShortcut>}
          </ContextMenuItem>
        ))}
        {submenu && (
          <ContextMenuSub>
            <ContextMenuSubTrigger inset={useInset}>도구 더보기</ContextMenuSubTrigger>
            <ContextMenuSubContent className="w-44">
              {SUB_ITEMS.map((item) => (
                <ContextMenuItem key={item} onSelect={() => {}}>
                  {item}
                </ContextMenuItem>
              ))}
              <ContextMenuSeparator />
              <ContextMenuItem variant="destructive" onSelect={() => {}}>
                삭제
              </ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        )}
        {checkbox && (
          <>
            <ContextMenuSeparator />
            <ContextMenuCheckboxItem inset={useInset} checked={showBookmarks} onCheckedChange={setShowBookmarks}>
              북마크 표시
            </ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem inset={useInset} checked={showFullUrls} onCheckedChange={setShowFullUrls}>
              전체 URL 표시
            </ContextMenuCheckboxItem>
          </>
        )}
        {radio && (
          <>
            <ContextMenuSeparator />
            <ContextMenuRadioGroup value={person} onValueChange={setPerson}>
              <ContextMenuLabel inset={useInset}>사용자</ContextMenuLabel>
              {PEOPLE.map((item) => (
                <ContextMenuRadioItem key={item.value} inset={useInset} value={item.value}>
                  {item.label}
                </ContextMenuRadioItem>
              ))}
            </ContextMenuRadioGroup>
          </>
        )}
      </ContextMenuContent>
    </ContextMenu>
  );
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'ContextMenu',
  importPath: '@/components/ui/context-menu',
  controls: {
    /* basic: ContextMenu 패밀리의 props */
    side: {
      type: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      defaultValue: 'right',
    },
    sideOffset: {
      type: 'select',
      options: ['0', '2', '8', '16'],
      defaultValue: '2',
    },
    align: {
      type: 'select',
      options: ['start', 'center', 'end'],
      defaultValue: 'start',
    },
    alignOffset: {
      type: 'select',
      options: ['0', '-4', '-8', '-16'],
      defaultValue: '0',
    },
    modal: {
      type: 'boolean',
      defaultValue: true,
    },
    loop: { type: 'boolean', defaultValue: false },
    inset: {
      type: 'boolean',
      defaultValue: false,
      disabled: {
        when: (values) => values.icon !== true,
      },
    },
    disabled: {
      type: 'boolean',
      defaultValue: false,
    },

    /* item: 메뉴 항목 안에 넣는 예시 구성 (ContextMenuItem) */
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
  },

  render: (props) => <ContextMenuPreview {...props} />,

  code: ({ sideOffset, alignOffset, inset, icon, shortcut, submenu, checkbox, radio }, formatProps) => {
    const useInset = icon && inset;
    const insetProp = useInset ? ' inset' : '';
    /* sideOffset / alignOffset은 숫자 prop이므로 직접 출력 (기본값 2 / 0) */
    const offsetProps = `${sideOffset === '2' ? '' : ` sideOffset={${sideOffset}}`}${alignOffset === '0' ? '' : ` alignOffset={${alignOffset}}`}`;
    const contentProps = `${formatProps(['side', 'align'])}${offsetProps}${formatProps(['loop'])}`;
    const hasState = checkbox || radio;
    const components = [
      'ContextMenu',
      ...(checkbox ? ['ContextMenuCheckboxItem'] : []),
      'ContextMenuContent',
      'ContextMenuItem',
      ...(radio ? ['ContextMenuLabel', 'ContextMenuRadioGroup', 'ContextMenuRadioItem'] : []),
      ...(submenu || hasState ? ['ContextMenuSeparator'] : []),
      ...(shortcut ? ['ContextMenuShortcut'] : []),
      ...(submenu ? ['ContextMenuSub', 'ContextMenuSubContent', 'ContextMenuSubTrigger'] : []),
      'ContextMenuTrigger',
    ];
    const icons = icon ? ITEMS.flatMap((item) => (item.iconName ? [item.iconName] : [])).sort() : [];
    /* 아이콘이 있는 항목은 아이콘 컴포넌트를 데이터로 지정 */
    const data = [
      ...formatDataArray(
        'items',
        ITEMS.map((item) => ({
          label: item.label,
          icon: icon && item.iconName ? raw(item.iconName) : undefined,
          shortcut: shortcut ? item.shortcut : undefined,
          disabled: item.disabled,
        })),
      ),
      ...(submenu ? ['', `const subItems = [${SUB_ITEMS.map((item) => `'${item}'`).join(', ')}];`] : []),
      ...(radio ? ['', ...formatDataArray('people', PEOPLE)] : []),
    ];
    const menu = [
      `<ContextMenu${formatProps(['modal'])}>`,
      `  <ContextMenuTrigger${formatProps(['disabled'])} className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">`,
      '    여기를 우클릭하세요',
      '  </ContextMenuTrigger>',
      `  <ContextMenuContent${contentProps} className="w-52">`,
      '    {items.map((item) => (',
      /* 아이콘이 없는 항목만 inset 지정 */
      `      <ContextMenuItem key={item.label}${useInset ? ' inset={!item.icon}' : ''} disabled={item.disabled} onSelect={() => {}}>`,
      ...(icon ? ['        {item.icon && <item.icon />}'] : []),
      '        {item.label}',
      ...(shortcut ? ['        <ContextMenuShortcut>{item.shortcut}</ContextMenuShortcut>'] : []),
      '      </ContextMenuItem>',
      '    ))}',
      /* 하위 메뉴 예시 */
      ...(submenu
        ? [
            '    <ContextMenuSub>',
            `      <ContextMenuSubTrigger${insetProp}>도구 더보기</ContextMenuSubTrigger>`,
            '      <ContextMenuSubContent className="w-44">',
            '        {subItems.map((item) => (',
            '          <ContextMenuItem key={item} onSelect={() => {}}>',
            '            {item}',
            '          </ContextMenuItem>',
            '        ))}',
            '        <ContextMenuSeparator />',
            '        <ContextMenuItem variant="destructive" onSelect={() => {}}>삭제</ContextMenuItem>',
            '      </ContextMenuSubContent>',
            '    </ContextMenuSub>',
          ]
        : []),
      /* 체크 항목 예시 (여러 개 동시 선택) */
      ...(checkbox
        ? [
            '    <ContextMenuSeparator />',
            `    <ContextMenuCheckboxItem${insetProp} checked={showBookmarks} onCheckedChange={setShowBookmarks}>`,
            '      북마크 표시',
            '    </ContextMenuCheckboxItem>',
            `    <ContextMenuCheckboxItem${insetProp} checked={showFullUrls} onCheckedChange={setShowFullUrls}>`,
            '      전체 URL 표시',
            '    </ContextMenuCheckboxItem>',
          ]
        : []),
      /* 라디오 항목 예시 (그룹 안에서 하나만 선택) */
      ...(radio
        ? [
            '    <ContextMenuSeparator />',
            '    <ContextMenuRadioGroup value={person} onValueChange={setPerson}>',
            `      <ContextMenuLabel${insetProp}>사용자</ContextMenuLabel>`,
            '      {people.map((item) => (',
            `        <ContextMenuRadioItem key={item.value}${insetProp} value={item.value}>`,
            '          {item.label}',
            '        </ContextMenuRadioItem>',
            '      ))}',
            '    </ContextMenuRadioGroup>',
          ]
        : []),
      '  </ContextMenuContent>',
      '</ContextMenu>',
    ];

    return [
      ...(hasState ? [`import { useState } from 'react';`] : []),
      ...(icons.length ? [`import { ${icons.join(', ')} } from 'lucide-react';`] : []),
      `import {`,
      ...components.map((name) => `  ${name},`),
      `} from '@/components/ui/context-menu';`,
      '',
      ...data,
      '',
      /* 체크 / 라디오 항목은 선택 상태를 관리해야 하므로 컴포넌트 형태로 표시 */
      ...(hasState
        ? [
            'export const ContextMenuDemo = () => {',
            ...(checkbox
              ? [
                  '  const [showBookmarks, setShowBookmarks] = useState(true);',
                  '  const [showFullUrls, setShowFullUrls] = useState(false);',
                ]
              : []),
            ...(radio ? [`  const [person, setPerson] = useState('${PEOPLE[0].value}');`] : []),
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
