import { DotIcon } from 'lucide-react';
import { useLocationHash } from '@/hooks/useLocationHash';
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

/* 메뉴명을 해시 링크로 변환 (예: Menu 1 → #menu-1) */
const toHash = (item: string) => `#${item.toLowerCase().replace(' ', '-')}`;

/* 사이드바 메뉴 예시 (선택한 메뉴를 활성 상태로 표시, 모바일에서 선택 시 시트가 닫힘, icon으로 접힌 경우 툴팁으로 메뉴명 표시) */
const DemoSidebarMenu = ({ long }: { long: boolean }) => {
  /* 선택한 메뉴는 현재 해시로 판단 (해시가 없으면 첫 번째 메뉴) */
  const activeHash = useLocationHash() || toHash(MENU_ITEMS[0]);

  return (
    <TooltipProvider>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {(long ? LONG_MENU_ITEMS : MENU_ITEMS).map((item) => (
              <SidebarMenuItem key={item}>
                <SidebarMenuButton tooltip={item} isActive={activeHash === toHash(item)} asChild>
                  {/* 실제 사용과 같이 링크로 작성 (iframe 안에서 페이지 이동하지 않도록 해시 링크 사용) */}
                  <a href={toHash(item)}>
                    <DotIcon />
                    <span>{item}</span>
                  </a>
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
    /* sidebar: 기본, floating: 떠 있는 카드 형태, inset: 본문(LayoutMain)이 안쪽 카드 형태 */
    variant: { type: 'select', options: ['sidebar', 'floating', 'inset'], defaultValue: 'sidebar' },
    /* offcanvas: 화면 밖으로 완전히 숨김, icon: 아이콘 너비로 축소 */
    collapsible: { type: 'select', options: ['offcanvas', 'icon'], defaultValue: 'offcanvas' },
    /* 미리보기 본문을 길게 표시 (컴포넌트 prop 아님, 스크롤 시 헤더와 사이드바 고정 동작 확인용) */
    longContent: { type: 'boolean', defaultValue: false },
    /* 미리보기 사이드바 메뉴를 많이 표시 (컴포넌트 prop 아님, 사이드바 내부 스크롤 동작 확인용) */
    longSidebar: { type: 'boolean', defaultValue: false },
  },
  render: ({ variant, collapsible, longContent, longSidebar }) => (
    <HeaderSidebarLayout>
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
  code: ({ longContent, longSidebar }, formatProps) => `import { type ReactNode, useSyncExternalStore } from 'react';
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
  href: \`#menu-\${index + 1}\`,
}));`
    : `const MENU_ITEMS = [
  { title: 'Menu 1', href: '#menu-1' },
  { title: 'Menu 2', href: '#menu-2' },
  { title: 'Menu 3', href: '#menu-3' },
];`
}

/*
 * 현재 URL의 해시 값 (해시 링크로 이동하면 갱신)
 * 예시에서는 해시 링크로 선택한 메뉴를 판단 (라우터를 사용하는 경우 현재 경로로 판단, 예: react-router의 useLocation().pathname)
 */
const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};

const useLocationHash = () => useSyncExternalStore(subscribe, () => window.location.hash);

export const PageLayout = ({ children }: { children?: ReactNode }) => {
  /* 선택한 메뉴는 현재 해시로 판단 (해시가 없으면 첫 번째 메뉴) */
  const activeHash = useLocationHash() || MENU_ITEMS[0].href;

  return (
    <HeaderSidebarLayout>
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
                    <SidebarMenuItem key={item.href}>
                      {/* tooltip : icon으로 접힌 경우 메뉴명 표시 */}
                      <SidebarMenuButton tooltip={item.title} isActive={activeHash === item.href} asChild>
                        <a href={item.href}>
                          <DotIcon />
                          <span>{item.title}</span>
                        </a>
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
