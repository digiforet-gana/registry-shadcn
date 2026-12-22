import { useState } from 'react';
import { DotIcon } from 'lucide-react';
import { useLocationHash } from '@/hooks/useLocationHash';
import { definePlayground } from '@/lib/playground';
import { cn } from '@/lib/utils';
import {
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from '../sidebar/sidebar';
import { DocsLayout, LayoutBody, LayoutHeader, LayoutMain, LayoutSidebar, LayoutToc } from './docs-layout';

/* 메뉴 3개 (longSidebar인 경우 사이드바 내부 스크롤 확인용으로 30개) */
const createMenuItems = (length: number) => Array.from({ length }, (_, index) => `Menu ${index + 1}`);

const MENU_ITEMS = createMenuItems(3);
const LONG_MENU_ITEMS = createMenuItems(30);

/* 메뉴명을 해시 링크로 변환 (예: Menu 1 → #menu-1) */
const toHash = (item: string) => `#${item.toLowerCase().replace(' ', '-')}`;

/* 목차를 표시할 최소 화면 너비 (기본값 xl, 그 외에는 className으로 변경) */
const TOC_BREAKPOINT_CLASS = { xl: undefined, lg: 'lg:flex', md: 'md:flex' } as const;

/* 사이드바 메뉴 예시 (선택한 메뉴를 활성 상태로 표시, 모바일에서 선택 시 시트가 닫힘) */
const DemoSidebarMenu = ({ long }: { long: boolean }) => {
  /* 선택한 메뉴는 현재 해시로 판단 (해시가 없으면 첫 번째 메뉴) */
  const activeHash = useLocationHash() || toHash(MENU_ITEMS[0]);

  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarMenu>
          {(long ? LONG_MENU_ITEMS : MENU_ITEMS).map((item) => (
            <SidebarMenuItem key={item}>
              <SidebarMenuButton isActive={activeHash === toHash(item)} asChild>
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
  );
};

const TOC_ITEMS = ['Section 1', 'Section 2', 'Section 3'];

/* 목차 예시 (선택한 항목을 활성 상태로 표시) */
const DemoToc = () => {
  const [activeSection, setActiveSection] = useState(TOC_ITEMS[0]);

  return (
    <nav aria-label="목차" className="flex flex-col gap-2 text-sm">
      <p className="font-medium">On This Page</p>
      {TOC_ITEMS.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setActiveSection(item)}
          className={cn(
            'text-left text-muted-foreground transition-colors hover:text-foreground',
            activeSection === item && 'text-foreground',
          )}
        >
          {item}
        </button>
      ))}
    </nav>
  );
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'DocsLayout',
  importPath: '@/components/ui/docs-layout',
  controls: {
    /* 목차를 표시할 최소 화면 너비 (컴포넌트 prop 아님, className으로 적용) */
    tocBreakpoint: { type: 'select', options: ['xl', 'lg', 'md'], defaultValue: 'xl' },
    /* 미리보기 본문을 길게 표시 (컴포넌트 prop 아님, 스크롤 시 헤더, 사이드바, 목차 고정 동작 확인용) */
    longContent: { type: 'boolean', defaultValue: false },
    /* 미리보기 사이드바 메뉴를 많이 표시 (컴포넌트 prop 아님, 사이드바 내부 스크롤 동작 확인용) */
    longSidebar: { type: 'boolean', defaultValue: false },
  },
  render: ({ tocBreakpoint, longContent, longSidebar }) => (
    <DocsLayout>
      <LayoutHeader className="flex items-center border-b bg-background p-2">
        <SidebarTrigger />
        <span className="flex-1 text-center">Header</span>
        {/* 가운데 정렬을 위해 SidebarTrigger와 같은 너비 확보 */}
        <span className="size-7" />
      </LayoutHeader>

      <LayoutBody>
        <LayoutSidebar>
          <DemoSidebarMenu long={longSidebar} />
        </LayoutSidebar>

        {/* longContent인 경우 스크롤이 생기도록 본문 높이만 늘림 */}
        <LayoutMain className={longContent ? 'min-h-[200svh]' : undefined} />

        <LayoutToc className={cn('w-56 border-l p-4', TOC_BREAKPOINT_CLASS[tocBreakpoint])}>
          <DemoToc />
        </LayoutToc>
      </LayoutBody>
    </DocsLayout>
  ),
  code: ({ tocBreakpoint }) => `import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { DotIcon } from 'lucide-react';
import {
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  DocsLayout,
  LayoutBody,
  LayoutHeader,
  LayoutMain,
  LayoutSidebar,
  LayoutToc,
} from '@/components/ui/docs-layout';

const MENU_ITEMS = [
  { title: 'Menu 1', href: '/menu-1' },
  { title: 'Menu 2', href: '/menu-2' },
  { title: 'Menu 3', href: '/menu-3' },
];

/* 본문 제목의 id와 연결 (제목에 scroll-mt-(--layout-header-height)를 지정하면 이동 시 고정 헤더에 가려지지 않음) */
const TOC_ITEMS = [
  { title: 'Section 1', href: '#section-1' },
  { title: 'Section 2', href: '#section-2' },
  { title: 'Section 3', href: '#section-3' },
];

export const DocsPageLayout = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();

  return (
    <DocsLayout>
      <LayoutHeader className="flex h-14 items-center gap-2 border-b bg-background px-4">
        {/* 사이드바 열기/닫기 (모바일에서는 시트로 열림) */}
        <SidebarTrigger />
        {/* 헤더 내용 */}
      </LayoutHeader>

      <LayoutBody>
        <LayoutSidebar>
          {/* 메뉴가 많으면 SidebarContent 안에서 스크롤 */}
          <SidebarContent>
            <SidebarGroup>
              <SidebarMenu>
                {MENU_ITEMS.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton isActive={pathname === item.href} asChild>
                      <Link to={item.href}>
                        <DotIcon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </LayoutSidebar>

        <LayoutMain>{children}</LayoutMain>

        {/* ${tocBreakpoint === 'xl' ? '화면 너비 xl 미만에서는 숨겨짐' : `기본값은 xl 미만에서 숨겨짐 (${TOC_BREAKPOINT_CLASS[tocBreakpoint]}로 표시 기준 변경)`} */}
        <LayoutToc className="w-56 border-l p-4${tocBreakpoint === 'xl' ? '' : ` ${TOC_BREAKPOINT_CLASS[tocBreakpoint]}`}">
          <nav aria-label="목차" className="flex flex-col gap-2 text-sm">
            <p className="font-medium">On This Page</p>
            {TOC_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.title}
              </a>
            ))}
          </nav>
        </LayoutToc>
      </LayoutBody>
    </DocsLayout>
  );
};`,
});
