import { LockIcon, SettingsIcon, UserIcon } from 'lucide-react';
import { definePlayground, formatDataArray, raw } from '@/lib/playground';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';

const TABS = [
  {
    value: 'account',
    label: '계정',
    content: '계정 정보를 수정할 수 있습니다.',
    icon: UserIcon,
    iconName: 'UserIcon',
  },
  {
    value: 'password',
    label: '비밀번호',
    content: '비밀번호를 변경할 수 있습니다.',
    icon: LockIcon,
    iconName: 'LockIcon',
  },
  {
    value: 'settings',
    label: '설정',
    content: '환경설정을 관리할 수 있습니다.',
    icon: SettingsIcon,
    iconName: 'SettingsIcon',
  },
];
/* defaultValue를 켰을 때 처음 선택되어 있는 탭 */
const DEFAULT_VALUE = TABS[0].value;

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Tabs',
  importPath: '@/components/ui/tabs',
  controls: {
    /* basic: Tabs / TabsList / TabsTrigger의 props */
    variant: {
      type: 'select',
      options: ['default', 'line'],
      defaultValue: 'default',
    },
    orientation: {
      type: 'select',
      options: ['horizontal', 'vertical'],
      defaultValue: 'horizontal',
    },
    /* 처음 선택되어 있는 탭 (켜면 DEFAULT_VALUE, 끄면 선택된 탭 없음) */
    defaultValue: {
      type: 'boolean',
      defaultValue: true,
    },
    activationMode: {
      type: 'select',
      options: ['automatic', 'manual'],
      defaultValue: 'automatic',
    },
    loop: {
      type: 'boolean',
      defaultValue: true,
    },
    disabled: { type: 'boolean', defaultValue: false },

    /* icon: 탭 제목 옆 아이콘 예시 */
    icon: {
      type: 'boolean',
      defaultValue: true,
      group: 'icon',
    },
    'data-icon': {
      type: 'select',
      options: ['inline-start', 'inline-end'],
      defaultValue: 'inline-start',
      group: 'icon',
      disabled: { when: (values) => values.icon !== true },
    },
  },

  render: ({ variant, orientation, defaultValue, activationMode, loop, disabled, icon, 'data-icon': dataIcon }) => (
    /* defaultValue는 처음 렌더링될 때만 적용되므로 값이 바뀌면 key로 다시 마운트 */
    <Tabs
      key={String(defaultValue)}
      defaultValue={defaultValue ? DEFAULT_VALUE : undefined}
      orientation={orientation}
      activationMode={activationMode}
      className="w-full max-w-sm"
    >
      <TabsList variant={variant} loop={loop}>
        {TABS.map((tab, index) => (
          <TabsTrigger key={tab.value} value={tab.value} disabled={disabled && index === TABS.length - 1}>
            {/* 아이콘은 data-icon으로 위치(텍스트 앞 / 뒤)에 맞게 여백 조정 */}
            {icon && dataIcon === 'inline-start' && <tab.icon data-icon={dataIcon} />}
            {tab.label}
            {icon && dataIcon === 'inline-end' && <tab.icon data-icon={dataIcon} />}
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

  code: ({ defaultValue, disabled, icon, 'data-icon': dataIcon }, formatProps) => {
    /* 아이콘은 컴포넌트이므로 따옴표 없이 표시, 마지막 탭 비활성화는 데이터의 disabled로 지정 */
    const tabs = TABS.map((tab, index) => ({
      value: tab.value,
      label: tab.label,
      content: tab.content,
      icon: icon ? raw(tab.iconName) : undefined,
      disabled: disabled && index === TABS.length - 1 ? true : undefined,
    }));
    const icons = TABS.map((tab) => tab.iconName).join(', ');

    return [
      ...(icon ? [`import { ${icons} } from 'lucide-react';`] : []),
      `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';`,
      '',
      ...formatDataArray('tabs', tabs),
      '',
      `<Tabs${defaultValue ? ` defaultValue="${DEFAULT_VALUE}"` : ''}${formatProps(['orientation', 'activationMode'])} className="w-full max-w-sm">`,
      `  <TabsList${formatProps(['variant', 'loop'])}>`,
      '    {tabs.map((tab) => (',
      `      <TabsTrigger key={tab.value} value={tab.value}${disabled ? ' disabled={tab.disabled}' : ''}>`,
      /* 아이콘을 끄면 텍스트만, 켜면 data-icon에 따라 텍스트 앞 / 뒤에 배치 */
      ...(!icon
        ? ['        {tab.label}']
        : dataIcon === 'inline-start'
          ? [`        <tab.icon data-icon="${dataIcon}" />`, '        {tab.label}']
          : ['        {tab.label}', `        <tab.icon data-icon="${dataIcon}" />`]),
      '      </TabsTrigger>',
      '    ))}',
      '  </TabsList>',
      '  {tabs.map((tab) => (',
      '    <TabsContent key={tab.value} value={tab.value}>',
      '      {tab.content}',
      '    </TabsContent>',
      '  ))}',
      '</Tabs>',
    ].join('\n');
  },
});
