import { useState } from 'react';
import { definePlayground } from '@/lib/playground';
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

const ITEMS = [
  { label: 'Back', shortcut: '⌘[' },
  { label: 'Forward', shortcut: '⌘]', disabled: true },
  { label: 'Reload', shortcut: '⌘R' },
];
const SUB_ITEMS = ['Save Page...', 'Create Shortcut...', 'Name Window...'];
const PEOPLE = ['Pedro Duarte', 'Colm Tuite'];

type PreviewProps = {
  modal: boolean;
  dir: 'ltr' | 'rtl';
  disabled: boolean;
  side: 'top' | 'right' | 'bottom' | 'left';
  align: 'start' | 'center' | 'end';
  sideOffset: string;
  alignOffset: string;
  loop: boolean;
  inset: boolean;
  shortcut: boolean;
  submenu: boolean;
  checkbox: boolean;
  radio: boolean;
};

/* 체크 / 라디오 항목의 선택 상태를 관리하기 위한 미리보기 컴포넌트 */
const ContextMenuPreview = ({
  modal,
  dir,
  disabled,
  side,
  align,
  sideOffset,
  alignOffset,
  loop,
  inset,
  shortcut,
  submenu,
  checkbox,
  radio,
}: PreviewProps) => {
  const [showBookmarks, setShowBookmarks] = useState(true);
  const [showFullUrls, setShowFullUrls] = useState(false);
  const [person, setPerson] = useState(PEOPLE[0]);

  return (
    <ContextMenu modal={modal} dir={dir}>
      <ContextMenuTrigger
        disabled={disabled}
        className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm"
      >
        Right click here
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
          <ContextMenuItem key={item.label} inset={inset} disabled={item.disabled} onSelect={() => {}}>
            {item.label}
            {shortcut && <ContextMenuShortcut>{item.shortcut}</ContextMenuShortcut>}
          </ContextMenuItem>
        ))}
        {submenu && (
          <ContextMenuSub>
            <ContextMenuSubTrigger inset={inset}>More Tools</ContextMenuSubTrigger>
            <ContextMenuSubContent className="w-44">
              {SUB_ITEMS.map((item) => (
                <ContextMenuItem key={item} onSelect={() => {}}>
                  {item}
                </ContextMenuItem>
              ))}
              <ContextMenuSeparator />
              <ContextMenuItem variant="destructive" onSelect={() => {}}>
                Delete
              </ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        )}
        {checkbox && (
          <>
            <ContextMenuSeparator />
            <ContextMenuCheckboxItem checked={showBookmarks} onCheckedChange={setShowBookmarks}>
              Show Bookmarks
            </ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem checked={showFullUrls} onCheckedChange={setShowFullUrls}>
              Show Full URLs
            </ContextMenuCheckboxItem>
          </>
        )}
        {radio && (
          <>
            <ContextMenuSeparator />
            <ContextMenuRadioGroup value={person} onValueChange={setPerson}>
              <ContextMenuLabel inset={inset}>People</ContextMenuLabel>
              {PEOPLE.map((name) => (
                <ContextMenuRadioItem key={name} value={name}>
                  {name}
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
    /* 메뉴가 열려 있는 동안 바깥 요소와 상호작용 / 페이지 스크롤 차단 */
    modal: { type: 'boolean', defaultValue: true },
    /* 텍스트 방향 (rtl이면 하위 메뉴가 왼쪽으로 열리고 키보드 좌우 이동도 반전) */
    dir: { type: 'select', options: ['ltr', 'rtl'], defaultValue: 'ltr' },
    /* 우클릭해도 메뉴가 열리지 않음 (ContextMenuTrigger의 disabled) */
    disabled: { type: 'boolean', defaultValue: false },
    /* 우클릭한 위치 기준으로 메뉴가 나타나는 방향 / 정렬 (ContextMenuContent) */
    side: { type: 'select', options: ['top', 'right', 'bottom', 'left'], defaultValue: 'right' },
    align: { type: 'select', options: ['start', 'center', 'end'], defaultValue: 'start' },
    /* 우클릭한 위치와 메뉴 사이 간격 / align 방향 이동 거리 (px) */
    sideOffset: { type: 'select', options: ['0', '2', '8', '16'], defaultValue: '2' },
    alignOffset: { type: 'select', options: ['0', '4', '8', '16'], defaultValue: '0' },
    /* 키보드 방향키로 마지막 항목에서 처음 항목으로 순환 이동 */
    loop: { type: 'boolean', defaultValue: false },
    /* 항목 / 하위 메뉴 트리거 / 라벨의 왼쪽 들여쓰기 (inset prop) */
    inset: { type: 'boolean', defaultValue: true },
    /* 항목 우측 단축키 표시 (ContextMenuShortcut) */
    shortcut: { type: 'boolean', defaultValue: true },
    /* 하위 메뉴 (ContextMenuSub) */
    submenu: { type: 'boolean', defaultValue: true },
    /* 체크 항목 (ContextMenuCheckboxItem) */
    checkbox: { type: 'boolean', defaultValue: true },
    /* 라디오 항목 (ContextMenuRadioGroup / ContextMenuRadioItem) */
    radio: { type: 'boolean', defaultValue: true },
  },

  render: (props) => <ContextMenuPreview {...props} />,

  code: ({ sideOffset, alignOffset, inset, shortcut, submenu, checkbox, radio }, formatProps) => {
    const insetProp = inset ? ' inset' : '';
    /* sideOffset / alignOffset은 숫자 prop이므로 직접 출력 (기본값 2 / 0) */
    const offsetProps = `${sideOffset === '2' ? '' : ` sideOffset={${sideOffset}}`}${alignOffset === '0' ? '' : ` alignOffset={${alignOffset}}`}`;
    const contentProps = `${formatProps(['side', 'align'])}${offsetProps}${formatProps(['loop'])}`;
    /* 체크 / 라디오 항목은 선택 상태를 관리해야 하므로 컴포넌트 형태로 표시 */
    const stateful = checkbox || radio;
    const components = [
      'ContextMenu',
      ...(checkbox ? ['ContextMenuCheckboxItem'] : []),
      'ContextMenuContent',
      'ContextMenuItem',
      ...(radio ? ['ContextMenuLabel', 'ContextMenuRadioGroup', 'ContextMenuRadioItem'] : []),
      ...(submenu || checkbox || radio ? ['ContextMenuSeparator'] : []),
      ...(shortcut ? ['ContextMenuShortcut'] : []),
      ...(submenu ? ['ContextMenuSub', 'ContextMenuSubContent', 'ContextMenuSubTrigger'] : []),
      'ContextMenuTrigger',
    ];
    const items = ITEMS.flatMap((item) => {
      const props = `${insetProp}${item.disabled ? ' disabled' : ''} onSelect={() => {}}`;

      return shortcut
        ? [
            `    <ContextMenuItem${props}>`,
            `      ${item.label}`,
            `      <ContextMenuShortcut>${item.shortcut}</ContextMenuShortcut>`,
            '    </ContextMenuItem>',
          ]
        : [`    <ContextMenuItem${props}>${item.label}</ContextMenuItem>`];
    });
    const menu = [
      `<ContextMenu${formatProps(['modal', 'dir'])}>`,
      `  <ContextMenuTrigger${formatProps(['disabled'])} className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">`,
      '    Right click here',
      '  </ContextMenuTrigger>',
      `  <ContextMenuContent${contentProps} className="w-52">`,
      ...items,
      ...(submenu
        ? [
            '    <ContextMenuSub>',
            `      <ContextMenuSubTrigger${insetProp}>More Tools</ContextMenuSubTrigger>`,
            '      <ContextMenuSubContent className="w-44">',
            ...SUB_ITEMS.map((item) => `        <ContextMenuItem onSelect={() => {}}>${item}</ContextMenuItem>`),
            '        <ContextMenuSeparator />',
            '        <ContextMenuItem variant="destructive" onSelect={() => {}}>Delete</ContextMenuItem>',
            '      </ContextMenuSubContent>',
            '    </ContextMenuSub>',
          ]
        : []),
      ...(checkbox
        ? [
            '    <ContextMenuSeparator />',
            '    <ContextMenuCheckboxItem checked={showBookmarks} onCheckedChange={setShowBookmarks}>',
            '      Show Bookmarks',
            '    </ContextMenuCheckboxItem>',
            '    <ContextMenuCheckboxItem checked={showFullUrls} onCheckedChange={setShowFullUrls}>',
            '      Show Full URLs',
            '    </ContextMenuCheckboxItem>',
          ]
        : []),
      ...(radio
        ? [
            '    <ContextMenuSeparator />',
            '    <ContextMenuRadioGroup value={person} onValueChange={setPerson}>',
            `      <ContextMenuLabel${insetProp}>People</ContextMenuLabel>`,
            ...PEOPLE.map((name) => `      <ContextMenuRadioItem value="${name}">${name}</ContextMenuRadioItem>`),
            '    </ContextMenuRadioGroup>',
          ]
        : []),
      '  </ContextMenuContent>',
      '</ContextMenu>',
    ];

    return [
      ...(stateful ? [`import { useState } from 'react';`] : []),
      `import {`,
      ...components.map((name) => `  ${name},`),
      `} from '@/components/ui/context-menu';`,
      '',
      ...(stateful
        ? [
            'export const ContextMenuDemo = () => {',
            ...(checkbox
              ? [
                  '  const [showBookmarks, setShowBookmarks] = useState(true);',
                  '  const [showFullUrls, setShowFullUrls] = useState(false);',
                ]
              : []),
            ...(radio ? [`  const [person, setPerson] = useState('${PEOPLE[0]}');`] : []),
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
