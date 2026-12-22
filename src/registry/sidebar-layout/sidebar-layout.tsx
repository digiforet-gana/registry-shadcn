import type { ComponentProps, MouseEvent } from 'react';
import { cn } from 'cn';
import { Sidebar, SidebarInset, SidebarProvider, useSidebar } from '@/components/ui/sidebar';

/*
 * 화면 전체 높이의 사이드바 + 본문(헤더 포함) 구조만 담당하는 레이아웃 (shadcn Sidebar 컴포넌트 기반)
 * - 사이드바 접기, 모바일 시트 전환, 단축키(Ctrl/Cmd + B) 등은 Sidebar 컴포넌트 기능을 그대로 사용
 * - 높이, 테두리, 배경, 여백 등 내부 구성은 각 영역의 className과 children으로 직접 작성
 */

/* SidebarProvider (open, defaultOpen, onOpenChange 등 사용 가능) */
export const SidebarLayout = (props: ComponentProps<typeof SidebarProvider>) => {
  return <SidebarProvider {...props} />;
};

/*
 * Sidebar (side, variant, collapsible 사용 가능, side="right"인 경우 LayoutMain 뒤에 배치)
 * 모바일에서 사이드바 안의 링크(react-router의 Link 포함)를 선택하면 시트가 자동으로 닫힘
 */
export const LayoutSidebar = ({ children, ...props }: ComponentProps<typeof Sidebar>) => {
  const { isMobile, setOpenMobile } = useSidebar();

  /* 모바일에서 사이드바(시트) 안의 링크를 선택하면 시트 닫기 (하위 메뉴 펼치기 등 링크가 아닌 버튼은 제외) */
  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (isMobile && event.target instanceof Element && event.target.closest('a[href]')) setOpenMobile(false);
  };

  return (
    <Sidebar {...props}>
      {/* display: contents로 Sidebar 내부 배치에 영향 없이 클릭만 감지 */}
      <div className="contents" onClick={handleClick}>
        {children}
      </div>
    </Sidebar>
  );
};

/* SidebarInset (헤더와 본문 내용을 포함, min-w-0 : 넓은 표 등이 있어도 레이아웃 밖으로 넘치지 않도록 처리) */
export const LayoutMain = ({ className, ...props }: ComponentProps<typeof SidebarInset>) => {
  return <SidebarInset className={cn('min-w-0', className)} {...props} />;
};

/*
 * LayoutMain 안 첫 번째에 배치하는 헤더
 * sticky : 스크롤해도 화면 상단에 고정 (본문 위에 겹치므로 배경색 지정 필요)
 * 모바일에서 사이드바를 열 수 있도록 SidebarTrigger 배치 필요
 */
export const LayoutHeader = ({
  sticky = true,
  className,
  ...props
}: ComponentProps<'header'> & { sticky?: boolean }) => {
  return (
    <header
      data-slot="layout-header"
      data-sticky={sticky}
      className={cn('shrink-0', sticky && 'sticky top-0 z-40', className)}
      {...props}
    />
  );
};
