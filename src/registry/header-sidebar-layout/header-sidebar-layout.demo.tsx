import { Link } from 'react-router';
import { DotIcon } from 'lucide-react';
import { usePreviewPath } from '@/hooks/usePreviewPath';
import { definePlayground } from '@/lib/playground';
import {
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from '../sidebar/sidebar';
import { TooltipProvider } from '../tooltip/tooltip';
import { HeaderSidebarLayout, LayoutBody, LayoutHeader, LayoutMain, LayoutSidebar } from './header-sidebar-layout';

/* 메뉴 3개 (longSidebar인 경우 사이드바 내부 스크롤 확인용으로 30개) */
const createMenuItems = (length: number) => Array.from({ length }, (_, index) => `Menu ${index + 1}`);

const MENU_ITEMS = createMenuItems(3);
const LONG_MENU_ITEMS = createMenuItems(30);

/* 메뉴명을 경로로 변환 (예: Menu 1 → /menu-1) */
const toPath = (item: string) => `/${item.toLowerCase().replace(' ', '-')}`;

/* 사이드바 메뉴 예시 (선택한 메뉴를 활성 상태로 표시, 모바일에서 선택 시 시트가 닫힘, icon으로 접힌 경우 툴팁으로 메뉴명 표시) */
const DemoSidebarMenu = ({ long }: { long: boolean }) => {
  /* 선택한 메뉴는 현재 경로로 판단 (미리보기 경로 아래의 경로 사용) */
  const { pathname, toPreviewPath } = usePreviewPath();

  return (
    <TooltipProvider>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {(long ? LONG_MENU_ITEMS : MENU_ITEMS).map((item) => (
              <SidebarMenuItem key={item}>
                <SidebarMenuButton tooltip={item} isActive={pathname === toPath(item)} asChild>
                  {/* Usage와 같은 경로로 이동 (미리보기 경로 아래로 이동) */}
                  <Link to={toPreviewPath(toPath(item))}>
                    <DotIcon />
                    <span>{item}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </TooltipProvider>
  );
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'HeaderSidebarLayout',
  importPath: '@/components/ui/header-sidebar-layout',
  controls: {
    variant: {
      type: 'select',
      options: ['sidebar', 'floating', 'inset'],
      defaultValue: 'sidebar',
    },
    collapsible: {
      type: 'select',
      options: ['offcanvas', 'icon'],
      defaultValue: 'offcanvas',
    },

    /* 사이드바의 처음 열림 상태 (모바일에서는 항상 닫힌 상태로 시작) */
    defaultOpen: { type: 'boolean', defaultValue: true },

    /* content: 스크롤 동작을 확인하기 위한 예시 내용 (컴포넌트의 prop 아님) */
    longContent: {
      type: 'boolean',
      defaultValue: false,
      group: 'content',
    },
    longSidebar: {
      type: 'boolean',
      defaultValue: false,
      group: 'content',
    },
  },
  render: ({ variant, collapsible, longContent, defaultOpen, longSidebar }) => (
    /* defaultOpen은 처음 렌더링될 때만 적용되므로 key로 다시 생성 */
    <HeaderSidebarLayout key={String(defaultOpen)} defaultOpen={defaultOpen}>
      <LayoutHeader className="flex items-center border-b bg-background p-2">
        <SidebarTrigger />
        <span className="flex-1 text-center">Header</span>
        {/* 가운데 정렬을 위해 SidebarTrigger와 같은 너비 확보 */}
        <span className="size-7" />
      </LayoutHeader>

      <LayoutBody>
        <LayoutSidebar variant={variant} collapsible={collapsible}>
          <DemoSidebarMenu long={longSidebar} />
        </LayoutSidebar>

        {/* longContent인 경우 스크롤이 생기도록 본문 높이만 늘림 */}
        <LayoutMain className={longContent ? 'min-h-[200svh]' : undefined} />
      </LayoutBody>
    </HeaderSidebarLayout>
  ),
  code: ({ longContent, longSidebar }, formatProps) => `import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { DotIcon } from 'lucide-react';
import {
  HeaderSidebarLayout,
  LayoutBody,
  LayoutHeader,
  LayoutMain,
  LayoutSidebar,
} from '@/components/ui/header-sidebar-layout';
import {
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { TooltipProvider } from '@/components/ui/tooltip';

${
  longSidebar
    ? `/* 메뉴 30개 (예시: 사이드바 내부 스크롤 확인용) */
const MENU_ITEMS = Array.from({ length: 30 }, (_, index) => ({
  title: \`Menu \${index + 1}\`,
  url: \`/menu-\${index + 1}\`,
}));`
    : `const MENU_ITEMS = [
  { title: 'Menu 1', url: '/menu-1' },
  { title: 'Menu 2', url: '/menu-2' },
  { title: 'Menu 3', url: '/menu-3' },
];`
}

export const PageLayout = ({ children }: { children?: ReactNode }) => {
  /* 선택한 메뉴는 현재 경로로 판단 */
  const { pathname } = useLocation();

  return (
    <HeaderSidebarLayout${formatProps(['defaultOpen'])}>
      <LayoutHeader className="flex items-center border-b bg-background p-2">
        {/* 사이드바 열기/닫기 (모바일에서는 시트로 열림) */}
        <SidebarTrigger />
        <span className="flex-1 text-center">Header</span>
        {/* 가운데 정렬을 위해 SidebarTrigger와 같은 너비 확보 */}
        <span className="size-7" />
      </LayoutHeader>

      <LayoutBody>
        <LayoutSidebar${formatProps(['variant', 'collapsible'])}>
          {/* SidebarMenuButton의 tooltip 사용 시 필요 */}
          <TooltipProvider>
            {/* 메뉴가 많으면 SidebarContent 안에서 스크롤 */}
            <SidebarContent>
              <SidebarGroup>
                <SidebarMenu>
                  {MENU_ITEMS.map((item) => (
                    <SidebarMenuItem key={item.url}>
                      {/* tooltip : icon으로 접힌 경우 메뉴명 표시 */}
                      <SidebarMenuButton tooltip={item.title} isActive={pathname === item.url} asChild>
                        <Link to={item.url}>
                          <DotIcon />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
          </TooltipProvider>
        </LayoutSidebar>

        ${longContent ? `{/* 예시: 스크롤이 생기도록 본문 높이만 늘림 */}\n        <LayoutMain className="min-h-[200svh]">{children}</LayoutMain>` : '<LayoutMain>{children}</LayoutMain>'}
      </LayoutBody>
    </HeaderSidebarLayout>
  );
};`,
});
