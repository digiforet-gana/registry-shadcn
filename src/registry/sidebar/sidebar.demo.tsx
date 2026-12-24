import {
  CalendarIcon,
  ChevronRightIcon,
  HomeIcon,
  InboxIcon,
  MoreHorizontalIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  UserIcon,
} from 'lucide-react';
import { definePlayground, formatDataArray, raw } from '@/lib/playground';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../collapsible/collapsible';
import { TooltipProvider } from '../tooltip/tooltip';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from './sidebar';

type Item = {
  title: string;
  icon: typeof HomeIcon;
  iconName: string;
  badge?: string;
  action?: boolean;
  items?: string[];
};

/*
 * items가 있는 메뉴는 하위메뉴를 가짐
 * badge: 메뉴 오른쪽 개수 표시 (SidebarMenuBadge), action: 메뉴 오른쪽 더보기 버튼 (SidebarMenuAction)
 */
const ITEMS: Item[] = [
  { title: '홈', icon: HomeIcon, iconName: 'HomeIcon' },
  { title: '받은편지함', icon: InboxIcon, iconName: 'InboxIcon', badge: '24' },
  { title: '캘린더', icon: CalendarIcon, iconName: 'CalendarIcon', action: true },
  { title: '검색', icon: SearchIcon, iconName: 'SearchIcon' },
  { title: '설정', icon: SettingsIcon, iconName: 'SettingsIcon', items: ['일반', '팀', '결제'] },
];

/* example 탭에서 끈 예시의 데이터 필드는 제외 */
const getItems = ({ submenu, badge, action }: { submenu: boolean; badge: boolean; action: boolean }) =>
  ITEMS.map((item) => ({
    ...item,
    badge: badge ? item.badge : undefined,
    action: action ? item.action : undefined,
    items: submenu ? item.items : undefined,
  }));

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Sidebar',
  importPath: '@/components/ui/sidebar',
  controls: {
    /* basic: Sidebar / SidebarProvider / 메뉴 버튼의 props */
    side: {
      type: 'select',
      options: ['left', 'right'],
      defaultValue: 'left',
    },
    variant: {
      type: 'select',
      options: ['sidebar', 'floating', 'inset'],
      defaultValue: 'sidebar',
    },
    collapsible: {
      type: 'select',
      options: ['offcanvas', 'icon', 'none'],
      defaultValue: 'offcanvas',
    },
    defaultOpen: {
      type: 'boolean',
      defaultValue: true,
    },
    menuVariant: {
      type: 'select',
      options: ['default', 'outline'],
      defaultValue: 'default',
    },
    menuSize: {
      type: 'select',
      options: ['default', 'sm', 'lg'],
      defaultValue: 'default',
    },
    subMenuSize: {
      type: 'select',
      options: ['md', 'sm'],
      defaultValue: 'md',
      disabled: { when: (values) => values.submenu !== true },
    },

    /* 현재 선택된 메뉴 강조 (SidebarMenuButton / SidebarMenuSubButton의 isActive) */
    isActive: {
      type: 'boolean',
      defaultValue: false,
    },
    /* 더보기 버튼을 메뉴에 마우스를 올렸을 때만 표시 (SidebarMenuAction의 showOnHover) */
    showOnHover: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.action !== true },
    },
    /* 로딩 표시에 아이콘 자리 포함 (SidebarMenuSkeleton의 showIcon) */
    showIcon: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.skeleton !== true },
    },

    /* menu: 메뉴 항목 예시 (icon 모드로 접히면 배지 / 더보기 / + 버튼 / 하위메뉴는 자동으로 숨겨짐) */
    submenu: {
      type: 'boolean',
      defaultValue: true,
      group: 'menu',
    },
    badge: {
      type: 'boolean',
      defaultValue: true,
      group: 'menu',
    },
    action: {
      type: 'boolean',
      defaultValue: true,
      group: 'menu',
    },
    /* 메뉴를 불러오는 동안 표시하는 로딩 항목 (SidebarMenuSkeleton) */
    skeleton: {
      type: 'boolean',
      defaultValue: false,
      group: 'menu',
    },
    groupLabel: {
      type: 'boolean',
      defaultValue: true,
      group: 'menu',
    },
    /* 그룹 제목 오른쪽에 놓이는 버튼이므로 제목이 있을 때만 표시 */
    groupAction: {
      type: 'boolean',
      defaultValue: true,
      group: 'menu',
      disabled: { when: (values) => values.groupLabel !== true },
    },

    /* layout: 사이드바 상단 / 하단 / 가장자리 예시 */
    header: {
      type: 'boolean',
      defaultValue: true,
      group: 'layout',
    },
    /* 헤더 안 검색창 (SidebarInput) */
    input: {
      type: 'boolean',
      defaultValue: false,
      group: 'layout',
      disabled: { when: (values) => values.header !== true },
    },
    footer: {
      type: 'boolean',
      defaultValue: true,
      group: 'layout',
    },
    /* 푸터 위 구분선 (SidebarSeparator) */
    separator: {
      type: 'boolean',
      defaultValue: false,
      group: 'layout',
      disabled: { when: (values) => values.footer !== true },
    },
    rail: {
      type: 'boolean',
      defaultValue: true,
      group: 'layout',
    },
  },

  render: ({
    side,
    variant,
    collapsible,
    defaultOpen,
    menuVariant,
    menuSize,
    subMenuSize,
    isActive,
    showOnHover,
    showIcon,
    submenu,
    badge,
    action,
    skeleton,
    groupLabel,
    groupAction,
    header,
    input,
    footer,
    separator,
    rail,
  }) => {
    const items = getItems({ submenu, badge, action });

    return (
      /*
       * Sidebar는 화면 기준(position: fixed, 높이 100svh)으로 배치되므로,
       * 데모에서는 transform으로 기준을 이 박스로 바꾸고 높이를 박스에 맞춤
       */
      <div className="h-112 w-full overflow-hidden rounded-lg border" style={{ transform: 'translateZ(0)' }}>
        <TooltipProvider>
          <SidebarProvider
            key={`${side}-${variant}-${collapsible}-${defaultOpen}`}
            defaultOpen={defaultOpen}
            className="h-full min-h-0"
          >
            <Sidebar side={side} variant={variant} collapsible={collapsible} className="h-full">
              {header && (
                <SidebarHeader>
                  <span className="px-2 text-sm font-semibold group-data-[collapsible=icon]:hidden">Acme Inc.</span>
                  {input && (
                    <SidebarInput
                      placeholder="메뉴 검색"
                      aria-label="메뉴 검색"
                      className="group-data-[collapsible=icon]:hidden"
                    />
                  )}
                </SidebarHeader>
              )}
              <SidebarContent>
                <SidebarGroup>
                  {groupLabel && <SidebarGroupLabel>애플리케이션</SidebarGroupLabel>}
                  {groupLabel && groupAction && (
                    <SidebarGroupAction title="메뉴 추가" onClick={() => {}}>
                      <PlusIcon />
                      <span className="sr-only">메뉴 추가</span>
                    </SidebarGroupAction>
                  )}
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {items.map((item, index) =>
                        item.items ? (
                          /* 하위메뉴: Collapsible로 감싸 메뉴 버튼 클릭 시 접고 펼침 */
                          <Collapsible key={item.title} defaultOpen className="group/collapsible" asChild>
                            <SidebarMenuItem>
                              <CollapsibleTrigger asChild>
                                <SidebarMenuButton variant={menuVariant} size={menuSize} tooltip={item.title}>
                                  <item.icon />
                                  <span>{item.title}</span>
                                  <ChevronRightIcon className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                                </SidebarMenuButton>
                              </CollapsibleTrigger>
                              <CollapsibleContent>
                                <SidebarMenuSub>
                                  {item.items.map((subItem, subIndex) => (
                                    <SidebarMenuSubItem key={subItem}>
                                      <SidebarMenuSubButton
                                        href="#"
                                        size={subMenuSize}
                                        isActive={isActive && subIndex === 0}
                                        onClick={(event) => event.preventDefault()}
                                      >
                                        <span>{subItem}</span>
                                      </SidebarMenuSubButton>
                                    </SidebarMenuSubItem>
                                  ))}
                                </SidebarMenuSub>
                              </CollapsibleContent>
                            </SidebarMenuItem>
                          </Collapsible>
                        ) : (
                          <SidebarMenuItem key={item.title}>
                            {/*
                             * isActive: 현재 선택된 메뉴 표시
                             * tooltip: icon 모드로 접혔을 때 마우스를 올리면 메뉴 이름 표시
                             */}
                            <SidebarMenuButton
                              variant={menuVariant}
                              size={menuSize}
                              isActive={isActive && index === 0}
                              tooltip={item.title}
                              onClick={() => {}}
                            >
                              <item.icon />
                              <span>{item.title}</span>
                            </SidebarMenuButton>
                            {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                            {item.action && (
                              <SidebarMenuAction showOnHover={showOnHover} onClick={() => {}}>
                                <MoreHorizontalIcon />
                                <span className="sr-only">더보기</span>
                              </SidebarMenuAction>
                            )}
                          </SidebarMenuItem>
                        ),
                      )}
                      {skeleton &&
                        Array.from({ length: 2 }, (_, index) => (
                          <SidebarMenuItem key={index}>
                            <SidebarMenuSkeleton showIcon={showIcon} />
                          </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              </SidebarContent>
              {footer && separator && <SidebarSeparator />}
              {footer && (
                <SidebarFooter>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton tooltip="홍길동" onClick={() => {}}>
                        <UserIcon />
                        <span>홍길동</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarFooter>
              )}
              {rail && <SidebarRail />}
            </Sidebar>
            <SidebarInset className="min-h-0">
              <header className="flex h-12 items-center gap-2 border-b px-4">
                <SidebarTrigger />
                <span className="text-sm font-medium">홈</span>
              </header>
              <div className="p-4 text-sm text-muted-foreground">
                왼쪽 위 버튼 또는 Ctrl(⌘) + B로 사이드바를 열고 닫을 수 있습니다.
              </div>
            </SidebarInset>
          </SidebarProvider>
        </TooltipProvider>
      </div>
    );
  },

  code: (
    {
      menuVariant,
      menuSize,
      subMenuSize,
      isActive,
      showOnHover,
      showIcon,
      submenu,
      badge,
      action,
      skeleton,
      groupLabel,
      groupAction,
      header,
      input,
      footer,
      separator,
      rail,
    },
    formatProps,
  ) => {
    const hasGroupAction = groupLabel && groupAction;
    const hasInput = header && input;
    /* SidebarMenuButton의 variant, size는 컨트롤 이름이 다르므로 직접 표시 (기본값이면 생략) */
    const menuProps = [
      menuVariant === 'default' ? '' : ` variant="${menuVariant}"`,
      menuSize === 'default' ? '' : ` size="${menuSize}"`,
    ].join('');
    const indent = (lines: string[], spaces: number) => lines.map((line) => ' '.repeat(spaces) + line);

    const icons = [
      ...ITEMS.map((item) => item.iconName),
      ...(submenu ? ['ChevronRightIcon'] : []),
      ...(action ? ['MoreHorizontalIcon'] : []),
      ...(hasGroupAction ? ['PlusIcon'] : []),
      ...(footer ? ['UserIcon'] : []),
    ].sort();
    const sidebarImports = [
      'Sidebar',
      'SidebarContent',
      ...(footer ? ['SidebarFooter'] : []),
      'SidebarGroup',
      ...(hasGroupAction ? ['SidebarGroupAction'] : []),
      'SidebarGroupContent',
      ...(groupLabel ? ['SidebarGroupLabel'] : []),
      ...(header ? ['SidebarHeader'] : []),
      ...(hasInput ? ['SidebarInput'] : []),
      'SidebarInset',
      'SidebarMenu',
      ...(action ? ['SidebarMenuAction'] : []),
      ...(badge ? ['SidebarMenuBadge'] : []),
      'SidebarMenuButton',
      'SidebarMenuItem',
      ...(skeleton ? ['SidebarMenuSkeleton'] : []),
      ...(submenu ? ['SidebarMenuSub', 'SidebarMenuSubButton', 'SidebarMenuSubItem'] : []),
      'SidebarProvider',
      ...(rail ? ['SidebarRail'] : []),
      ...(footer && separator ? ['SidebarSeparator'] : []),
      'SidebarTrigger',
    ];

    /* 데이터 필드 설명 (켜져 있는 예시만) */
    const fieldNotes = [
      ...(submenu ? [' * items가 있는 메뉴는 하위메뉴를 가짐'] : []),
      ...(badge ? [' * badge: 메뉴 오른쪽 개수 표시 (SidebarMenuBadge)'] : []),
      ...(action ? [' * action: 메뉴 오른쪽 더보기 버튼 (SidebarMenuAction)'] : []),
    ];

    /* 하위메뉴가 없는 일반 메뉴 항목 */
    const plainItem = [
      '<SidebarMenuItem key={item.title}>',
      '  {/*',
      ...(isActive ? ['   * isActive: 현재 선택된 메뉴 표시'] : []),
      '   * tooltip: icon 모드로 접혔을 때 마우스를 올리면 메뉴 이름 표시',
      '   */}',
      `  <SidebarMenuButton${menuProps}${isActive ? ' isActive={index === 0}' : ''} tooltip={item.title} onClick={() => {}}>`,
      '    <item.icon />',
      '    <span>{item.title}</span>',
      '  </SidebarMenuButton>',
      ...(badge || action ? ['  {/* 배지 / 더보기 버튼 (icon 모드로 접히면 자동으로 숨겨짐) */}'] : []),
      ...(badge ? ['  {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}'] : []),
      ...(action
        ? [
            '  {item.action && (',
            `    <SidebarMenuAction${showOnHover ? ' showOnHover' : ''} onClick={() => {}}>`,
            '      <MoreHorizontalIcon />',
            '      <span className="sr-only">더보기</span>',
            '    </SidebarMenuAction>',
            '  )}',
          ]
        : []),
      '</SidebarMenuItem>',
    ];

    /* 하위메뉴가 있으면 Collapsible 항목과 일반 항목으로 나눠 표시 */
    const menuItems = submenu
      ? [
          `{items.map(${isActive ? '(item, index)' : '(item)'} =>`,
          '  item.items ? (',
          '    // 하위메뉴: Collapsible로 감싸 메뉴 버튼 클릭 시 접고 펼침 (icon 모드로 접히면 하위메뉴는 자동으로 숨겨짐)',
          '    <Collapsible key={item.title} defaultOpen className="group/collapsible" asChild>',
          '      <SidebarMenuItem>',
          '        <CollapsibleTrigger asChild>',
          `          <SidebarMenuButton${menuProps} tooltip={item.title}>`,
          '            <item.icon />',
          '            <span>{item.title}</span>',
          '            <ChevronRightIcon className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />',
          '          </SidebarMenuButton>',
          '        </CollapsibleTrigger>',
          '        <CollapsibleContent>',
          '          <SidebarMenuSub>',
          `            {item.items.map(${isActive ? '(subItem, subIndex)' : '(subItem)'} => (`,
          '              <SidebarMenuSubItem key={subItem}>',
          '                <SidebarMenuSubButton',
          '                  href="#"',
          /* SidebarMenuSubButton의 size도 컨트롤 이름이 다르므로 직접 표시 (기본값 md면 생략) */
          ...(subMenuSize === 'md' ? [] : [`                  size="${subMenuSize}"`]),
          ...(isActive ? ['                  isActive={subIndex === 0}'] : []),
          '                  onClick={(event) => event.preventDefault()}',
          '                >',
          '                  <span>{subItem}</span>',
          '                </SidebarMenuSubButton>',
          '              </SidebarMenuSubItem>',
          '            ))}',
          '          </SidebarMenuSub>',
          '        </CollapsibleContent>',
          '      </SidebarMenuItem>',
          '    </Collapsible>',
          '  ) : (',
          ...indent(plainItem, 4),
          '  ),',
          ')}',
        ]
      : [`{items.map(${isActive ? '(item, index)' : '(item)'} => (`, ...indent(plainItem, 2), '))}'];

    return [
      `import { ${icons.join(', ')} } from 'lucide-react';`,
      ...(submenu
        ? [`import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';`]
        : []),
      'import {',
      ...sidebarImports.map((name) => `  ${name},`),
      `} from '@/components/ui/sidebar';`,
      `import { TooltipProvider } from '@/components/ui/tooltip';`,
      '',
      ...(fieldNotes.length > 0 ? ['/*', ...fieldNotes, ' */'] : []),
      /* 아이콘은 컴포넌트, 하위메뉴는 배열이므로 따옴표 없이 표시 */
      ...formatDataArray(
        'items',
        getItems({ submenu, badge, action }).map((item) => ({
          title: item.title,
          icon: raw(item.iconName),
          badge: item.badge,
          action: item.action,
          items: item.items ? raw(`[${item.items.map((sub) => `'${sub}'`).join(', ')}]`) : undefined,
        })),
      ),
      '',
      '/*',
      ' * Sidebar는 화면 기준(position: fixed, 높이 100svh)으로 배치되므로,',
      ' * 이처럼 정해진 크기의 박스 안에 넣을 때는 transform으로 기준을 이 박스로 바꾸고 높이를 박스에 맞춤',
      ' * (앱 전체 레이아웃으로 쓸 때는 바깥 div와 h-full, min-h-0 className을 제거)',
      ' */',
      `<div className="h-112 w-full overflow-hidden rounded-lg border" style={{ transform: 'translateZ(0)' }}>`,
      '  {/* SidebarMenuButton의 tooltip을 쓰려면 TooltipProvider 필요 */}',
      '  <TooltipProvider>',
      `    <SidebarProvider${formatProps(['defaultOpen'])} className="h-full min-h-0">`,
      `      <Sidebar${formatProps(['side', 'variant', 'collapsible'])} className="h-full">`,
      ...(header
        ? [
            '        <SidebarHeader>',
            '          <span className="px-2 text-sm font-semibold group-data-[collapsible=icon]:hidden">Acme Inc.</span>',
            ...(hasInput
              ? [
                  '          <SidebarInput placeholder="메뉴 검색" aria-label="메뉴 검색" className="group-data-[collapsible=icon]:hidden" />',
                ]
              : []),
            '        </SidebarHeader>',
          ]
        : []),
      '        <SidebarContent>',
      '          <SidebarGroup>',
      ...(groupLabel ? ['            <SidebarGroupLabel>애플리케이션</SidebarGroupLabel>'] : []),
      ...(hasGroupAction
        ? [
            '            {/* 그룹 제목 오른쪽 버튼 (icon 모드로 접히면 자동으로 숨겨짐) */}',
            '            <SidebarGroupAction title="메뉴 추가" onClick={() => {}}>',
            '              <PlusIcon />',
            '              <span className="sr-only">메뉴 추가</span>',
            '            </SidebarGroupAction>',
          ]
        : []),
      '            <SidebarGroupContent>',
      '              <SidebarMenu>',
      ...indent(menuItems, 16),
      ...(skeleton
        ? [
            '                {/* 메뉴를 불러오는 동안 표시하는 로딩 항목 */}',
            '                {Array.from({ length: 2 }, (_, index) => (',
            '                  <SidebarMenuItem key={index}>',
            `                    <SidebarMenuSkeleton${showIcon ? ' showIcon' : ''} />`,
            '                  </SidebarMenuItem>',
            '                ))}',
          ]
        : []),
      '              </SidebarMenu>',
      '            </SidebarGroupContent>',
      '          </SidebarGroup>',
      '        </SidebarContent>',
      ...(footer
        ? [
            ...(separator ? ['        <SidebarSeparator />'] : []),
            '        {/* 하단 사용자 정보 */}',
            '        <SidebarFooter>',
            '          <SidebarMenu>',
            '            <SidebarMenuItem>',
            '              <SidebarMenuButton tooltip="홍길동" onClick={() => {}}>',
            '                <UserIcon />',
            '                <span>홍길동</span>',
            '              </SidebarMenuButton>',
            '            </SidebarMenuItem>',
            '          </SidebarMenu>',
            '        </SidebarFooter>',
          ]
        : []),
      ...(rail ? ['        {/* 사이드바 가장자리를 클릭해 접고 펼침 */}', '        <SidebarRail />'] : []),
      '      </Sidebar>',
      '      <SidebarInset className="min-h-0">',
      '        <header className="flex h-12 items-center gap-2 border-b px-4">',
      '          <SidebarTrigger />',
      '          <span className="text-sm font-medium">홈</span>',
      '        </header>',
      '        <div className="p-4 text-sm text-muted-foreground">',
      '          왼쪽 위 버튼 또는 Ctrl(⌘) + B로 사이드바를 열고 닫을 수 있습니다.',
      '        </div>',
      '      </SidebarInset>',
      '    </SidebarProvider>',
      '  </TooltipProvider>',
      '</div>',
    ].join('\n');
  },
});
