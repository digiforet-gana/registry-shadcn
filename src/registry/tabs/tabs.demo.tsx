import { LockIcon, SettingsIcon, UserIcon } from 'lucide-react';
import { definePlayground } from '@/lib/playground';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';

const TABS = [
  {
    value: 'account',
    label: 'Account',
    content: 'Make changes to your account here.',
    icon: UserIcon,
    iconName: 'UserIcon',
  },
  { value: 'password', label: 'Password', content: 'Change your password here.', icon: LockIcon, iconName: 'LockIcon' },
  {
    value: 'settings',
    label: 'Settings',
    content: 'Manage your preferences here.',
    icon: SettingsIcon,
    iconName: 'SettingsIcon',
  },
];

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Tabs',
  importPath: '@/components/ui/tabs',
  controls: {
    /* TabsList 스타일 (default: 배경형, line: 밑줄형) */
    variant: { type: 'select', options: ['default', 'line'], defaultValue: 'default' },
    orientation: { type: 'select', options: ['horizontal', 'vertical'], defaultValue: 'horizontal' },
    /* 처음 선택된 탭 (상태를 직접 관리할 때는 value + onValueChange 사용) */
    defaultValue: { type: 'select', options: ['account', 'password', 'settings'], defaultValue: 'account' },
    /* automatic: 방향키로 포커스만 옮겨도 탭 전환, manual: Enter / Space를 눌러야 전환 */
    activationMode: { type: 'select', options: ['automatic', 'manual'], defaultValue: 'automatic' },
    /* 방향키로 이동할 때 마지막 탭에서 첫 탭으로 순환 (TabsList prop) */
    loop: { type: 'boolean', defaultValue: true },
    /* 글자 방향 (rtl이면 탭 순서와 방향키 동작이 좌우 반전) */
    dir: { type: 'select', options: ['ltr', 'rtl'], defaultValue: 'ltr' },
    /* 탭 아이콘 위치 (data-icon 값에 따라 해당 쪽 여백이 줄어듦) */
    icon: { type: 'select', options: ['none', 'inline-start', 'inline-end'], defaultValue: 'none' },
    /* 마지막 탭 비활성화 */
    disabled: { type: 'boolean', defaultValue: false },
  },

  render: ({ variant, orientation, defaultValue, activationMode, loop, dir, icon, disabled }) => (
    /* defaultValue는 처음 렌더링될 때만 적용되므로 값이 바뀌면 key로 다시 마운트 */
    <Tabs
      key={defaultValue}
      defaultValue={defaultValue}
      orientation={orientation}
      activationMode={activationMode}
      dir={dir}
      className="w-full max-w-sm"
    >
      <TabsList variant={variant} loop={loop}>
        {TABS.map(({ value, label, icon: Icon }, index) => (
          <TabsTrigger key={value} value={value} disabled={disabled && index === TABS.length - 1}>
            {icon === 'inline-start' && <Icon data-icon="inline-start" />}
            {label}
            {icon === 'inline-end' && <Icon data-icon="inline-end" />}
          </TabsTrigger>
        ))}
      </TabsList>
      {TABS.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  ),

  code: ({ defaultValue, icon, disabled }, formatProps) => {
    const triggers = TABS.flatMap((tab, index) => {
      const open = `    <TabsTrigger value="${tab.value}"${disabled && index === TABS.length - 1 ? ' disabled' : ''}>`;

      if (icon === 'none') return [`${open}${tab.label}</TabsTrigger>`];

      const iconCode = `<${tab.iconName} data-icon="${icon}" />`;
      const content = icon === 'inline-start' ? [iconCode, tab.label] : [tab.label, iconCode];

      return [open, ...content.map((line) => `      ${line}`), '    </TabsTrigger>'];
    });
    const contents = TABS.map((tab) => `  <TabsContent value="${tab.value}">${tab.content}</TabsContent>`);
    const icons = TABS.map((tab) => tab.iconName).join(', ');

    return [
      ...(icon !== 'none' ? [`import { ${icons} } from 'lucide-react';`] : []),
      `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';`,
      '',
      /* defaultValue는 기본값이어도 처음 선택될 탭을 지정해야 하므로 항상 표시 */
      `<Tabs defaultValue="${defaultValue}"${formatProps(['orientation', 'activationMode', 'dir'])} className="w-full max-w-sm">`,
      `  <TabsList${formatProps(['variant', 'loop'])}>`,
      ...triggers,
      '  </TabsList>',
      ...contents,
      '</Tabs>',
    ].join('\n');
  },
});
