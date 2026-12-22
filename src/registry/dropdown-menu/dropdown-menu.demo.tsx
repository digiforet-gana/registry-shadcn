import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from './dropdown-menu';

const ITEMS = [
  { label: 'Profile', shortcut: '⇧⌘P' },
  { label: 'Billing', shortcut: '⌘B' },
  { label: 'Settings', shortcut: '⌘S' },
];
const SUB_ITEMS = ['Email', 'Message'];

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'DropdownMenu',
  importPath: '@/components/ui/dropdown-menu',
  controls: {
    /* 처음 렌더링될 때 열린 상태로 시작 */
    defaultOpen: { type: 'boolean', defaultValue: false },
    /* true면 메뉴가 열려 있는 동안 바깥 요소와 상호작용 차단 (스크롤 잠금 포함) */
    modal: { type: 'boolean', defaultValue: true },
    /* 읽기 방향 (rtl이면 하위 메뉴가 왼쪽으로 열리고 방향키 좌우가 반대로 동작) */
    dir: { type: 'select', options: ['ltr', 'rtl'], defaultValue: 'ltr' },
    /* 트리거 기준으로 메뉴가 표시될 방향 (공간이 부족하면 반대쪽으로 자동 전환) */
    side: { type: 'select', options: ['top', 'right', 'bottom', 'left'], defaultValue: 'bottom' },
    /* side 방향에 수직인 축 기준 정렬 (Popover와 달리 기본값이 start) */
    align: { type: 'select', options: ['start', 'center', 'end'], defaultValue: 'start' },
    /* 트리거와 메뉴 사이 간격 / align 방향 이동 거리 (px) */
    sideOffset: { type: 'select', options: ['0', '4', '8', '16'], defaultValue: '4' },
    alignOffset: { type: 'select', options: ['0', '4', '8', '16'], defaultValue: '0' },
    /* 방향키로 이동할 때 마지막 항목에서 첫 항목으로 순환 */
    loop: { type: 'boolean', defaultValue: false },
    /* 항목 / 하위 메뉴 트리거 / 라벨의 왼쪽 들여쓰기 (inset prop) */
    inset: { type: 'boolean', defaultValue: false },
    /* 항목 오른쪽 단축키 표시 */
    shortcut: { type: 'boolean', defaultValue: true },
    /* 그룹의 마지막 항목(Settings) 비활성화 */
    disabled: { type: 'boolean', defaultValue: false },
  },

  render: ({ defaultOpen, modal, dir, side, align, sideOffset, alignOffset, loop, inset, shortcut, disabled }) => (
    /* defaultOpen은 처음 렌더링될 때만 적용되므로 key로 다시 생성 */
    <DropdownMenu key={String(defaultOpen)} defaultOpen={defaultOpen} modal={modal} dir={dir}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side={side}
        align={align}
        sideOffset={Number(sideOffset)}
        alignOffset={Number(alignOffset)}
        loop={loop}
        className="w-48"
      >
        <DropdownMenuLabel inset={inset}>My Account</DropdownMenuLabel>
        <DropdownMenuGroup>
          {ITEMS.map((item, index) => (
            <DropdownMenuItem
              key={item.label}
              inset={inset}
              disabled={disabled && index === ITEMS.length - 1}
              onSelect={() => {}}
            >
              {item.label}
              {shortcut && <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut>}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger inset={inset}>Invite Users</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {SUB_ITEMS.map((item) => (
              <DropdownMenuItem key={item} onSelect={() => {}}>
                {item}
              </DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" inset={inset} onSelect={() => {}}>
          Log Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),

  code: ({ shortcut, disabled, sideOffset, alignOffset }, formatProps) => {
    const insetProp = formatProps(['inset']);
    const items = ITEMS.map((item, index) => {
      const itemProps = `${insetProp}${disabled && index === ITEMS.length - 1 ? ' disabled' : ''}`;

      return shortcut
        ? `      <DropdownMenuItem${itemProps} onSelect={() => {}}>\n        ${item.label}\n        <DropdownMenuShortcut>${item.shortcut}</DropdownMenuShortcut>\n      </DropdownMenuItem>`
        : `      <DropdownMenuItem${itemProps} onSelect={() => {}}>${item.label}</DropdownMenuItem>`;
    });
    /* sideOffset / alignOffset은 숫자 prop이므로 직접 출력 (기본값 4 / 0) */
    const offsetAttrs = `${sideOffset === '4' ? '' : ` sideOffset={${sideOffset}}`}${alignOffset === '0' ? '' : ` alignOffset={${alignOffset}}`}`;

    return [
      `import { Button } from '@/components/ui/button';`,
      `import {`,
      `  DropdownMenu,`,
      `  DropdownMenuContent,`,
      `  DropdownMenuGroup,`,
      `  DropdownMenuItem,`,
      `  DropdownMenuLabel,`,
      `  DropdownMenuSeparator,`,
      ...(shortcut ? [`  DropdownMenuShortcut,`] : []),
      `  DropdownMenuSub,`,
      `  DropdownMenuSubContent,`,
      `  DropdownMenuSubTrigger,`,
      `  DropdownMenuTrigger,`,
      `} from '@/components/ui/dropdown-menu';`,
      '',
      `<DropdownMenu${formatProps(['defaultOpen', 'modal', 'dir'])}>`,
      '  <DropdownMenuTrigger asChild>',
      '    <Button variant="outline">Open Menu</Button>',
      '  </DropdownMenuTrigger>',
      `  <DropdownMenuContent${formatProps(['side', 'align'])}${offsetAttrs}${formatProps(['loop'])} className="w-48">`,
      `    <DropdownMenuLabel${insetProp}>My Account</DropdownMenuLabel>`,
      '    <DropdownMenuGroup>',
      ...items,
      '    </DropdownMenuGroup>',
      '    <DropdownMenuSeparator />',
      '    <DropdownMenuSub>',
      `      <DropdownMenuSubTrigger${insetProp}>Invite Users</DropdownMenuSubTrigger>`,
      '      <DropdownMenuSubContent>',
      ...SUB_ITEMS.map((item) => `        <DropdownMenuItem onSelect={() => {}}>${item}</DropdownMenuItem>`),
      '      </DropdownMenuSubContent>',
      '    </DropdownMenuSub>',
      '    <DropdownMenuSeparator />',
      `    <DropdownMenuItem variant="destructive"${insetProp} onSelect={() => {}}>`,
      '      Log Out',
      '    </DropdownMenuItem>',
      '  </DropdownMenuContent>',
      '</DropdownMenu>',
    ].join('\n');
  },
});
