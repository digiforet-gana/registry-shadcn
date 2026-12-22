import { useState } from 'react';
import { definePlayground } from '@/lib/playground';
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from './menubar';

const PROFILES = ['Andy', 'Benoit', 'Luis'];

/* 처음부터 열어 둘 메뉴를 지정할 때 각 MenubarMenu에 붙이는 value */
const MENUS = ['file', 'edit', 'view', 'profiles'] as const;

type Menu = (typeof MENUS)[number];
type Side = 'top' | 'right' | 'bottom' | 'left';
type Align = 'start' | 'center' | 'end';

interface MenubarPreviewProps {
  shortcut: boolean;
  side: Side;
  align: Align;
  sideOffset: number;
  alignOffset: number;
  defaultValue: 'none' | Menu;
  loop: boolean;
  dir: 'ltr' | 'rtl';
}

/* 체크 / 라디오 항목의 선택 상태를 관리하기 위한 미리보기 컴포넌트 */
const MenubarPreview = ({
  shortcut,
  side,
  align,
  sideOffset,
  alignOffset,
  defaultValue,
  loop,
  dir,
}: MenubarPreviewProps) => {
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [showFullUrls, setShowFullUrls] = useState(true);
  const [profile, setProfile] = useState('Benoit');

  const keys = (value: string) => shortcut && <MenubarShortcut>{value}</MenubarShortcut>;
  /* defaultValue를 지정한 경우에만 각 메뉴에 value를 붙임 */
  const menuValue = (value: Menu) => (defaultValue === 'none' ? undefined : value);
  const contentProps = { side, align, sideOffset, alignOffset };

  return (
    <Menubar defaultValue={defaultValue === 'none' ? undefined : defaultValue} loop={loop} dir={dir}>
      <MenubarMenu value={menuValue('file')}>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent {...contentProps}>
          <MenubarItem onSelect={() => {}}>New Tab {keys('⌘T')}</MenubarItem>
          <MenubarItem onSelect={() => {}}>New Window {keys('⌘N')}</MenubarItem>
          <MenubarItem disabled>New Incognito Window</MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Share</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onSelect={() => {}}>Email link</MenubarItem>
              <MenubarItem onSelect={() => {}}>Messages</MenubarItem>
              <MenubarItem onSelect={() => {}}>Notes</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem onSelect={() => {}}>Print... {keys('⌘P')}</MenubarItem>
          <MenubarSeparator />
          <MenubarItem variant="destructive" onSelect={() => {}}>
            Close Window {keys('⇧⌘W')}
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu value={menuValue('edit')}>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent {...contentProps}>
          <MenubarItem onSelect={() => {}}>Undo {keys('⌘Z')}</MenubarItem>
          <MenubarItem onSelect={() => {}}>Redo {keys('⇧⌘Z')}</MenubarItem>
          <MenubarSeparator />
          <MenubarItem onSelect={() => {}}>Cut</MenubarItem>
          <MenubarItem onSelect={() => {}}>Copy</MenubarItem>
          <MenubarItem onSelect={() => {}}>Paste</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu value={menuValue('view')}>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent {...contentProps}>
          <MenubarCheckboxItem checked={showBookmarks} onCheckedChange={setShowBookmarks}>
            Always Show Bookmarks Bar
          </MenubarCheckboxItem>
          <MenubarCheckboxItem checked={showFullUrls} onCheckedChange={setShowFullUrls}>
            Always Show Full URLs
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem inset onSelect={() => {}}>
            Reload {keys('⌘R')}
          </MenubarItem>
          <MenubarItem inset disabled>
            Force Reload {keys('⇧⌘R')}
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu value={menuValue('profiles')}>
        <MenubarTrigger>Profiles</MenubarTrigger>
        <MenubarContent {...contentProps}>
          <MenubarRadioGroup value={profile} onValueChange={setProfile}>
            {PROFILES.map((name) => (
              <MenubarRadioItem key={name} value={name}>
                {name}
              </MenubarRadioItem>
            ))}
          </MenubarRadioGroup>
          <MenubarSeparator />
          <MenubarItem inset onSelect={() => {}}>
            Edit...
          </MenubarItem>
          <MenubarItem inset onSelect={() => {}}>
            Add Profile...
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Menubar',
  importPath: '@/components/ui/menubar',
  controls: {
    /* 항목 우측 단축키 표시 (MenubarShortcut) */
    shortcut: { type: 'boolean', defaultValue: true },
    /* 메뉴가 나타나는 방향 / 정렬 (MenubarContent) */
    side: { type: 'select', options: ['top', 'right', 'bottom', 'left'], defaultValue: 'bottom' },
    align: { type: 'select', options: ['start', 'center', 'end'], defaultValue: 'start' },
    /* 트리거와 메뉴 사이 간격 / 정렬 방향 이동 거리 (px, MenubarContent 기본값 8 / -4) */
    sideOffset: { type: 'select', options: ['0', '4', '8', '16'], defaultValue: '8' },
    alignOffset: { type: 'select', options: ['-8', '-4', '0', '4', '8'], defaultValue: '-4' },
    /* 처음부터 열려 있을 메뉴 (Menubar의 defaultValue, 각 MenubarMenu에 같은 value 지정 필요) */
    defaultValue: { type: 'select', options: ['none', ...MENUS], defaultValue: 'none' },
    /* 키보드 좌우 이동 시 마지막 트리거에서 처음 트리거로 순환 */
    loop: { type: 'boolean', defaultValue: true },
    /* 텍스트 방향 (rtl이면 키보드 좌우 이동 방향이 반대) */
    dir: { type: 'select', options: ['ltr', 'rtl'], defaultValue: 'ltr' },
  },

  /* defaultValue는 처음 한 번만 적용되므로 값이 바뀌면 다시 마운트 */
  render: ({ shortcut, side, align, sideOffset, alignOffset, defaultValue, loop, dir }) => (
    <MenubarPreview
      key={defaultValue}
      shortcut={shortcut}
      side={side}
      align={align}
      sideOffset={Number(sideOffset)}
      alignOffset={Number(alignOffset)}
      defaultValue={defaultValue}
      loop={loop}
      dir={dir}
    />
  ),

  /* 체크 / 라디오 항목의 선택 상태를 관리하므로 컴포넌트 형태로 표시 */
  code: ({ shortcut, sideOffset, alignOffset, defaultValue }, formatProps) => {
    /* sideOffset / alignOffset은 숫자이므로 중괄호로 표시 (기본값이면 생략) */
    const offsetAttrs = `${sideOffset === '8' ? '' : ` sideOffset={${sideOffset}}`}${alignOffset === '-4' ? '' : ` alignOffset={${alignOffset}}`}`;
    const contentAttrs = `${formatProps(['side', 'align'])}${offsetAttrs}`;
    /* defaultValue를 지정한 경우에만 각 메뉴에 value를 붙임 */
    const menu = (value: Menu) => `      <MenubarMenu${defaultValue === 'none' ? '' : ` value="${value}"`}>`;
    /* 일반 항목은 onSelect로 선택 동작을 연결 (disabled 항목은 생략) */
    const item = (label: string, keys: string, attrs = '') => {
      const props = `${attrs}${attrs.includes('disabled') ? '' : ' onSelect={() => {}}'}`;

      return shortcut
        ? [
            `          <MenubarItem${props}>`,
            `            ${label} <MenubarShortcut>${keys}</MenubarShortcut>`,
            '          </MenubarItem>',
          ]
        : [`          <MenubarItem${props}>${label}</MenubarItem>`];
    };

    return [
      `import { useState } from 'react';`,
      'import {',
      '  Menubar,',
      '  MenubarCheckboxItem,',
      '  MenubarContent,',
      '  MenubarItem,',
      '  MenubarMenu,',
      '  MenubarRadioGroup,',
      '  MenubarRadioItem,',
      '  MenubarSeparator,',
      ...(shortcut ? ['  MenubarShortcut,'] : []),
      '  MenubarSub,',
      '  MenubarSubContent,',
      '  MenubarSubTrigger,',
      '  MenubarTrigger,',
      `} from '@/components/ui/menubar';`,
      '',
      `const profiles = [${PROFILES.map((name) => `'${name}'`).join(', ')}];`,
      '',
      'export const MenubarDemo = () => {',
      '  const [showBookmarks, setShowBookmarks] = useState(false);',
      '  const [showFullUrls, setShowFullUrls] = useState(true);',
      `  const [profile, setProfile] = useState('Benoit');`,
      '',
      '  return (',
      `    <Menubar${formatProps(['defaultValue', 'loop', 'dir'])}>`,
      menu('file'),
      '        <MenubarTrigger>File</MenubarTrigger>',
      `        <MenubarContent${contentAttrs}>`,
      ...item('New Tab', '⌘T'),
      ...item('New Window', '⌘N'),
      '          <MenubarItem disabled>New Incognito Window</MenubarItem>',
      '          <MenubarSeparator />',
      '          <MenubarSub>',
      '            <MenubarSubTrigger>Share</MenubarSubTrigger>',
      '            <MenubarSubContent>',
      '              <MenubarItem onSelect={() => {}}>Email link</MenubarItem>',
      '              <MenubarItem onSelect={() => {}}>Messages</MenubarItem>',
      '              <MenubarItem onSelect={() => {}}>Notes</MenubarItem>',
      '            </MenubarSubContent>',
      '          </MenubarSub>',
      '          <MenubarSeparator />',
      ...item('Print...', '⌘P'),
      '          <MenubarSeparator />',
      ...item('Close Window', '⇧⌘W', ' variant="destructive"'),
      '        </MenubarContent>',
      '      </MenubarMenu>',
      menu('edit'),
      '        <MenubarTrigger>Edit</MenubarTrigger>',
      `        <MenubarContent${contentAttrs}>`,
      ...item('Undo', '⌘Z'),
      ...item('Redo', '⇧⌘Z'),
      '          <MenubarSeparator />',
      '          <MenubarItem onSelect={() => {}}>Cut</MenubarItem>',
      '          <MenubarItem onSelect={() => {}}>Copy</MenubarItem>',
      '          <MenubarItem onSelect={() => {}}>Paste</MenubarItem>',
      '        </MenubarContent>',
      '      </MenubarMenu>',
      menu('view'),
      '        <MenubarTrigger>View</MenubarTrigger>',
      `        <MenubarContent${contentAttrs}>`,
      '          <MenubarCheckboxItem checked={showBookmarks} onCheckedChange={setShowBookmarks}>',
      '            Always Show Bookmarks Bar',
      '          </MenubarCheckboxItem>',
      '          <MenubarCheckboxItem checked={showFullUrls} onCheckedChange={setShowFullUrls}>',
      '            Always Show Full URLs',
      '          </MenubarCheckboxItem>',
      '          <MenubarSeparator />',
      ...item('Reload', '⌘R', ' inset'),
      ...item('Force Reload', '⇧⌘R', ' inset disabled'),
      '        </MenubarContent>',
      '      </MenubarMenu>',
      menu('profiles'),
      '        <MenubarTrigger>Profiles</MenubarTrigger>',
      `        <MenubarContent${contentAttrs}>`,
      '          <MenubarRadioGroup value={profile} onValueChange={setProfile}>',
      '            {profiles.map((name) => (',
      '              <MenubarRadioItem key={name} value={name}>',
      '                {name}',
      '              </MenubarRadioItem>',
      '            ))}',
      '          </MenubarRadioGroup>',
      '          <MenubarSeparator />',
      '          <MenubarItem inset onSelect={() => {}}>',
      '            Edit...',
      '          </MenubarItem>',
      '          <MenubarItem inset onSelect={() => {}}>',
      '            Add Profile...',
      '          </MenubarItem>',
      '        </MenubarContent>',
      '      </MenubarMenu>',
      '    </Menubar>',
      '  );',
      '};',
    ].join('\n');
  },
});
