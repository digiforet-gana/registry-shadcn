import { useState } from 'react';
import { Link } from 'react-router';
import { DotIcon } from 'lucide-react';
import { usePreviewPath } from '@/hooks/usePreviewPath';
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

/* 메뉴명을 경로로 변환 (예: Menu 1 → /menu-1) */
const toPath = (item: string) => `/${item.toLowerCase().replace(' ', '-')}`;

/* 목차를 표시할 최소 화면 너비 (기본값 xl, 그 외에는 className으로 변경) */
const TOC_BREAKPOINT_CLASS = { xl: undefined, lg: 'lg:flex', md: 'md:flex' } as const;

/* 사이드바 메뉴 예시 (선택한 메뉴를 활성 상태로 표시, 모바일에서 선택 시 시트가 닫힘) */
const DemoSidebarMenu = ({ long }: { long: boolean }) => {
  /* 선택한 메뉴는 현재 경로로 판단 (미리보기 경로 아래의 경로 사용) */
  const { pathname, toPreviewPath } = usePreviewPath();

  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarMenu>
          {(long ? LONG_MENU_ITEMS : MENU_ITEMS).map((item) => (
            <SidebarMenuItem key={item}>
              <SidebarMenuButton isActive={pathname === toPath(item)} asChild>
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
    tocBreakpoint: {
      type: 'select',
      options: ['xl', 'lg', 'md'],
      defaultValue: 'xl',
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
  render: ({ tocBreakpoint, longContent, defaultOpen, longSidebar }) => (
    /* defaultOpen은 처음 렌더링될 때만 적용되므로 key로 다시 생성 */
    <DocsLayout key={String(defaultOpen)} defaultOpen={defaultOpen}>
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
  code: ({ tocBreakpoint, longContent, longSidebar }, formatProps) => `import { type ReactNode, useState } from 'react';
import { cn } from 'cn';
import { Link, useLocation } from 'react-router';
import { DotIcon } from 'lucide-react';
import {
  DocsLayout,
  LayoutBody,
  LayoutHeader,
  LayoutMain,
  LayoutSidebar,
  LayoutToc,
} from '@/components/ui/docs-layout';
import {
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from '@/components/ui/sidebar';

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

/*
 * 목차 항목 (예시에서는 선택 상태만 표시)
 * 실제 사용 시 본문 제목의 id와 연결된 링크로 작성 (제목에 scroll-mt-(--layout-header-height)를 지정하면 이동 시 고정 헤더에 가려지지 않음)
 */
const TOC_ITEMS = ['Section 1', 'Section 2', 'Section 3'];

export const DocsPageLayout = ({ children }: { children?: ReactNode }) => {
  /* 선택한 메뉴는 현재 경로로 판단 */
  const { pathname } = useLocation();
  /* 목차에서 선택한 항목 */
  const [activeSection, setActiveSection] = useState(TOC_ITEMS[0]);

  return (
    <DocsLayout${formatProps(['defaultOpen'])}>
      <LayoutHeader className="flex items-center border-b bg-background p-2">
        {/* 사이드바 열기/닫기 (모바일에서는 시트로 열림) */}
        <SidebarTrigger />
        <span className="flex-1 text-center">Header</span>
        {/* 가운데 정렬을 위해 SidebarTrigger와 같은 너비 확보 */}
        <span className="size-7" />
      </LayoutHeader>

      <LayoutBody>
        <LayoutSidebar>
          {/* 메뉴가 많으면 SidebarContent 안에서 스크롤 */}
          <SidebarContent>
            <SidebarGroup>
              <SidebarMenu>
                {MENU_ITEMS.map((item) => (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton isActive={pathname === item.url} asChild>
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
        </LayoutSidebar>

        ${longContent ? `{/* 예시: 스크롤이 생기도록 본문 높이만 늘림 */}\n        <LayoutMain className="min-h-[200svh]">{children}</LayoutMain>` : '<LayoutMain>{children}</LayoutMain>'}

        {/* ${tocBreakpoint === 'xl' ? '화면 너비 xl 미만에서는 숨겨짐' : `기본값은 xl 미만에서 숨겨짐 (${TOC_BREAKPOINT_CLASS[tocBreakpoint]}로 표시 기준 변경)`} */}
        <LayoutToc className="w-56 border-l p-4${tocBreakpoint === 'xl' ? '' : ` ${TOC_BREAKPOINT_CLASS[tocBreakpoint]}`}">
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
        </LayoutToc>
      </LayoutBody>
    </DocsLayout>
  );
};`,
});
