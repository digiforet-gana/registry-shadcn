import { useState } from 'react';
import { definePlayground } from '@/lib/playground';
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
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

const PROFILES = [
  { value: 'minjun', label: '민준' },
  { value: 'seoyeon', label: '서연' },
  { value: 'jiho', label: '지호' },
];

type Side = 'top' | 'right' | 'bottom' | 'left';
type Align = 'start' | 'center' | 'end';

/* example 탭: 예시로 넣는 메뉴 구성 요소 표시 여부 */
interface ItemOptions {
  shortcut: boolean;
  submenu: boolean;
  checkbox: boolean;
  radio: boolean;
  label: boolean;
  separator: boolean;
}

interface MenubarPreviewProps extends ItemOptions {
  side: Side;
  align: Align;
  sideOffset: number;
  alignOffset: number;
  defaultValue: boolean;
  variant: 'default' | 'destructive';
  inset: boolean;
  disabled: boolean;
}

/* 체크 / 라디오 항목의 선택 상태를 관리하기 위한 미리보기 컴포넌트 */
const MenubarPreview = ({
  side,
  align,
  sideOffset,
  alignOffset,
  defaultValue,
  variant,
  inset,
  disabled,
  shortcut,
  submenu,
  checkbox,
  radio,
  label,
  separator,
}: MenubarPreviewProps) => {
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [showFullUrls, setShowFullUrls] = useState(true);
  const [profile, setProfile] = useState('seoyeon');

  const keys = (value: string) => shortcut && <MenubarShortcut>{value}</MenubarShortcut>;
  const contentProps = { side, align, sideOffset, alignOffset };

  return (
    <Menubar defaultValue={defaultValue ? 'file' : undefined}>
      <MenubarMenu value="file">
        <MenubarTrigger>파일</MenubarTrigger>
        <MenubarContent {...contentProps}>
          <MenubarItem onSelect={() => {}}>새 탭 {keys('⌘T')}</MenubarItem>
          <MenubarItem onSelect={() => {}}>새 창 {keys('⌘N')}</MenubarItem>
          <MenubarItem disabled={disabled} onSelect={() => {}}>
            새 시크릿 창
          </MenubarItem>
          {separator && <MenubarSeparator />}
          {submenu && (
            <>
              <MenubarSub>
                <MenubarSubTrigger>공유</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarItem onSelect={() => {}}>이메일 링크</MenubarItem>
                  <MenubarItem onSelect={() => {}}>메시지</MenubarItem>
                  <MenubarItem onSelect={() => {}}>메모</MenubarItem>
                </MenubarSubContent>
              </MenubarSub>
              {separator && <MenubarSeparator />}
            </>
          )}
          <MenubarItem onSelect={() => {}}>인쇄... {keys('⌘P')}</MenubarItem>
          {separator && <MenubarSeparator />}
          <MenubarItem variant={variant} onSelect={() => {}}>
            창 닫기 {keys('⇧⌘W')}
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>편집</MenubarTrigger>
        <MenubarContent {...contentProps}>
          <MenubarItem onSelect={() => {}}>실행 취소 {keys('⌘Z')}</MenubarItem>
          <MenubarItem onSelect={() => {}}>다시 실행 {keys('⇧⌘Z')}</MenubarItem>
          {separator && <MenubarSeparator />}
          <MenubarItem onSelect={() => {}}>잘라내기</MenubarItem>
          <MenubarItem onSelect={() => {}}>복사</MenubarItem>
          <MenubarItem onSelect={() => {}}>붙여넣기</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>보기</MenubarTrigger>
        <MenubarContent {...contentProps}>
          {checkbox && (
            <>
              <MenubarCheckboxItem checked={showBookmarks} onCheckedChange={setShowBookmarks}>
                북마크바 항상 표시
              </MenubarCheckboxItem>
              <MenubarCheckboxItem checked={showFullUrls} onCheckedChange={setShowFullUrls}>
                전체 URL 항상 표시
              </MenubarCheckboxItem>
              {separator && <MenubarSeparator />}
            </>
          )}
          {/* 체크 항목과 글자 위치를 맞추기 위해 inset (체크 항목이 없으면 불필요) */}
          <MenubarItem inset={checkbox && inset} onSelect={() => {}}>
            새로고침 {keys('⌘R')}
          </MenubarItem>
          <MenubarItem inset={checkbox && inset} disabled={disabled} onSelect={() => {}}>
            강력 새로고침 {keys('⇧⌘R')}
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>프로필</MenubarTrigger>
        <MenubarContent {...contentProps}>
          {radio && (
            <>
              {/* 라디오 항목과 글자 위치를 맞추기 위해 inset */}
              {label && <MenubarLabel inset={inset}>프로필 전환</MenubarLabel>}
              <MenubarRadioGroup value={profile} onValueChange={setProfile}>
                {PROFILES.map((item) => (
                  <MenubarRadioItem key={item.value} value={item.value}>
                    {item.label}
                  </MenubarRadioItem>
                ))}
              </MenubarRadioGroup>
              {separator && <MenubarSeparator />}
            </>
          )}
          <MenubarItem inset={radio && inset} onSelect={() => {}}>
            편집...
          </MenubarItem>
          <MenubarItem inset={radio && inset} onSelect={() => {}}>
            프로필 추가...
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
    /* MenubarContent의 위치 props */
    side: {
      type: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      defaultValue: 'bottom',
    },
    sideOffset: {
      type: 'select',
      options: ['0', '4', '8', '16'],
      defaultValue: '8',
      unit: 'px',
    },
    align: {
      type: 'select',
      options: ['start', 'center', 'end'],
      defaultValue: 'start',
    },
    alignOffset: {
      type: 'select',
      options: ['-8', '-4', '0', '4', '8'],
      defaultValue: '-4',
      unit: 'px',
    },

    /* 처음 열려 있는 메뉴 (켜면 파일 메뉴, MenubarMenu의 value로 지정) */
    defaultValue: {
      type: 'boolean',
      defaultValue: false,
    },
    /* 창 닫기 항목에 적용 (MenubarItem의 variant) */
    variant: {
      type: 'select',
      options: ['default', 'destructive'],
      defaultValue: 'default',
    },
    /* 체크 / 라디오 항목과 글자 위치를 맞추는 들여쓰기 (MenubarItem / MenubarLabel의 inset) */
    inset: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.checkbox !== true && values.radio !== true },
    },
    /* 새 시크릿 창, 강력 새로고침 항목만 비활성화 (MenubarItem의 disabled) */
    disabled: {
      type: 'boolean',
      defaultValue: false,
    },

    /* items: 예시로 넣는 메뉴 구성 요소 */
    shortcut: {
      type: 'boolean',
      defaultValue: true,
      group: 'items',
    },
    submenu: {
      type: 'boolean',
      defaultValue: true,
      group: 'items',
    },
    checkbox: {
      type: 'boolean',
      defaultValue: true,
      group: 'items',
    },
    radio: {
      type: 'boolean',
      defaultValue: true,
      group: 'items',
    },
    label: {
      type: 'boolean',
      defaultValue: true,
      group: 'items',
      disabled: { when: (values) => values.radio !== true },
    },
    separator: {
      type: 'boolean',
      defaultValue: true,
      group: 'items',
    },
  },

  render: ({ sideOffset, alignOffset, ...props }) => (
    /* defaultValue는 처음 렌더링될 때만 적용되므로 key로 다시 생성 */
    <MenubarPreview
      key={String(props.defaultValue)}
      sideOffset={Number(sideOffset)}
      alignOffset={Number(alignOffset)}
      {...props}
    />
  ),

  code: (
    {
      sideOffset,
      alignOffset,
      defaultValue,
      variant,
      inset,
      disabled,
      shortcut,
      submenu,
      checkbox,
      radio,
      label,
      separator,
    },
    formatProps,
  ) => {
    /* sideOffset / alignOffset은 숫자이므로 중괄호로 표시 (기본값이면 생략) */
    const offsetAttrs = `${sideOffset === '8' ? '' : ` sideOffset={${sideOffset}}`}${alignOffset === '-4' ? '' : ` alignOffset={${alignOffset}}`}`;
    const contentAttrs = `${formatProps(['side', 'align'])}${offsetAttrs}`;
    const showLabel = radio && label;
    /* 일반 항목은 onSelect로 선택 동작을 연결 (disabled 항목은 생략), 단축키를 끄면 한 줄로 표시 */
    const item = (text: string, keys: string, attrs = '') => {
      const props = `${attrs}${attrs.includes('disabled') ? '' : ' onSelect={() => {}}'}`;

      return shortcut
        ? [
            `      <MenubarItem${props}>`,
            `        ${text} <MenubarShortcut>${keys}</MenubarShortcut>`,
            '      </MenubarItem>',
          ]
        : [`      <MenubarItem${props}>${text}</MenubarItem>`];
    };

    /* 사용하는 하위 컴포넌트만 import */
    const components = [
      'Menubar',
      ...(checkbox ? ['MenubarCheckboxItem'] : []),
      'MenubarContent',
      'MenubarItem',
      ...(showLabel ? ['MenubarLabel'] : []),
      'MenubarMenu',
      ...(radio ? ['MenubarRadioGroup', 'MenubarRadioItem'] : []),
      ...(separator ? ['MenubarSeparator'] : []),
      ...(shortcut ? ['MenubarShortcut'] : []),
      ...(submenu ? ['MenubarSub', 'MenubarSubContent', 'MenubarSubTrigger'] : []),
      'MenubarTrigger',
    ];
    /* 체크 / 라디오 항목의 선택 상태 */
    const states = [
      ...(checkbox
        ? [
            'const [showBookmarks, setShowBookmarks] = useState(false);',
            'const [showFullUrls, setShowFullUrls] = useState(true);',
          ]
        : []),
      ...(radio ? [`const [profile, setProfile] = useState('seoyeon');`] : []),
    ];

    const jsx = [
      `<Menubar${defaultValue ? ' defaultValue="file"' : ''}>`,
      `  <MenubarMenu${defaultValue ? ' value="file"' : ''}>`,
      '    <MenubarTrigger>파일</MenubarTrigger>',
      `    <MenubarContent${contentAttrs}>`,
      ...item('새 탭', '⌘T'),
      ...item('새 창', '⌘N'),
      `      <MenubarItem${disabled ? ' disabled' : ' onSelect={() => {}}'}>새 시크릿 창</MenubarItem>`,
      ...(separator ? ['      <MenubarSeparator />'] : []),
      ...(submenu
        ? [
            '      <MenubarSub>',
            '        <MenubarSubTrigger>공유</MenubarSubTrigger>',
            '        <MenubarSubContent>',
            '          <MenubarItem onSelect={() => {}}>이메일 링크</MenubarItem>',
            '          <MenubarItem onSelect={() => {}}>메시지</MenubarItem>',
            '          <MenubarItem onSelect={() => {}}>메모</MenubarItem>',
            '        </MenubarSubContent>',
            '      </MenubarSub>',
            ...(separator ? ['      <MenubarSeparator />'] : []),
          ]
        : []),
      ...item('인쇄...', '⌘P'),
      ...(separator ? ['      <MenubarSeparator />'] : []),
      ...item('창 닫기', '⇧⌘W', variant === 'default' ? '' : ` variant="${variant}"`),
      '    </MenubarContent>',
      '  </MenubarMenu>',
      '  <MenubarMenu>',
      '    <MenubarTrigger>편집</MenubarTrigger>',
      `    <MenubarContent${contentAttrs}>`,
      ...item('실행 취소', '⌘Z'),
      ...item('다시 실행', '⇧⌘Z'),
      ...(separator ? ['      <MenubarSeparator />'] : []),
      '      <MenubarItem onSelect={() => {}}>잘라내기</MenubarItem>',
      '      <MenubarItem onSelect={() => {}}>복사</MenubarItem>',
      '      <MenubarItem onSelect={() => {}}>붙여넣기</MenubarItem>',
      '    </MenubarContent>',
      '  </MenubarMenu>',
      '  <MenubarMenu>',
      '    <MenubarTrigger>보기</MenubarTrigger>',
      `    <MenubarContent${contentAttrs}>`,
      ...(checkbox
        ? [
            '      <MenubarCheckboxItem checked={showBookmarks} onCheckedChange={setShowBookmarks}>',
            '        북마크바 항상 표시',
            '      </MenubarCheckboxItem>',
            '      <MenubarCheckboxItem checked={showFullUrls} onCheckedChange={setShowFullUrls}>',
            '        전체 URL 항상 표시',
            '      </MenubarCheckboxItem>',
            ...(separator ? ['      <MenubarSeparator />'] : []),
          ]
        : []),
      /* 체크 항목이 있을 때만 글자 위치를 맞추기 위해 inset */
      ...item('새로고침', '⌘R', checkbox && inset ? ' inset' : ''),
      ...item('강력 새로고침', '⇧⌘R', `${checkbox && inset ? ' inset' : ''}${disabled ? ' disabled' : ''}`),
      '    </MenubarContent>',
      '  </MenubarMenu>',
      '  <MenubarMenu>',
      '    <MenubarTrigger>프로필</MenubarTrigger>',
      `    <MenubarContent${contentAttrs}>`,
      ...(showLabel ? [`      <MenubarLabel${inset ? ' inset' : ''}>프로필 전환</MenubarLabel>`] : []),
      ...(radio
        ? [
            '      <MenubarRadioGroup value={profile} onValueChange={setProfile}>',
            '        {profiles.map((item) => (',
            '          <MenubarRadioItem key={item.value} value={item.value}>',
            '            {item.label}',
            '          </MenubarRadioItem>',
            '        ))}',
            '      </MenubarRadioGroup>',
            ...(separator ? ['      <MenubarSeparator />'] : []),
          ]
        : []),
      /* 라디오 항목이 있을 때만 글자 위치를 맞추기 위해 inset */
      `      <MenubarItem${radio && inset ? ' inset' : ''} onSelect={() => {}}>편집...</MenubarItem>`,
      `      <MenubarItem${radio && inset ? ' inset' : ''} onSelect={() => {}}>프로필 추가...</MenubarItem>`,
      '    </MenubarContent>',
      '  </MenubarMenu>',
      '</Menubar>',
    ];

    return [
      ...(states.length ? [`import { useState } from 'react';`] : []),
      'import {',
      ...components.map((name) => `  ${name},`),
      `} from '@/components/ui/menubar';`,
      '',
      ...(radio
        ? [
            'const profiles = [',
            ...PROFILES.map((profile) => `  { value: '${profile.value}', label: '${profile.label}' },`),
            '];',
            '',
          ]
        : []),
      /* 체크 / 라디오 항목의 선택 상태를 관리하므로 상태가 있으면 컴포넌트 형태로 표시 */
      ...(states.length
        ? [
            'export const MenubarDemo = () => {',
            ...states.map((line) => `  ${line}`),
            '',
            '  return (',
            ...jsx.map((line) => `    ${line}`),
            '  );',
            '};',
          ]
        : jsx),
    ].join('\n');
  },
});
