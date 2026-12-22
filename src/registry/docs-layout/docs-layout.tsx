import { type ComponentProps, type MouseEvent, useLayoutEffect, useRef } from 'react';
import { cn } from 'cn';
import { Sidebar, SidebarInset, SidebarProvider, useSidebar } from '@/components/ui/sidebar';

/*
 * 헤더 + 왼쪽 메뉴(사이드바) + 본문 + 오른쪽 목차 구조만 담당하는 문서형 레이아웃 (shadcn Sidebar 컴포넌트 기반)
 * - 사이드바 접기, 모바일 시트 전환, 단축키(Ctrl/Cmd + B) 등은 Sidebar 컴포넌트 기능을 그대로 사용
 * - 높이, 테두리, 배경, 여백 등 내부 구성은 각 영역의 className과 children으로 직접 작성
 */

/* 헤더 높이 (사이드바, 목차를 헤더 바로 아래에 배치하는 데 사용) */
const HEADER_HEIGHT_VAR = '--layout-header-height';

/* SidebarProvider (open, defaultOpen, onOpenChange 등 사용 가능) */
export const DocsLayout = ({ className, ...props }: ComponentProps<typeof SidebarProvider>) => {
  return <SidebarProvider className={cn('flex-col', className)} {...props} />;
};

/*
 * 화면 상단에 고정되는 헤더 (본문 위에 겹치므로 배경색 지정 필요)
 * - 사이드바가 화면에 고정되어 있으므로 헤더도 항상 고정
 * - 헤더 높이를 측정해서 사이드바 위치에 사용 (높이는 className으로 자유롭게 지정)
 * - 모바일에서 사이드바를 열 수 있도록 SidebarTrigger 배치 필요
 */
export const LayoutHeader = ({ className, ref, ...props }: ComponentProps<'header'>) => {
  const headerRef = useRef<HTMLElement | null>(null);

  /* 화면에 그려지기 전에 측정해서 사이드바 위치가 어긋나 보이지 않도록 처리 */
  useLayoutEffect(() => {
    const header = headerRef.current;
    const layout = header?.closest<HTMLElement>('[data-slot="sidebar-wrapper"]');
    if (!header || !layout) return;

    const updateHeight = () => layout.style.setProperty(HEADER_HEIGHT_VAR, `${header.offsetHeight}px`);
    updateHeight();

    /* 화면 크기에 따라 헤더 높이가 바뀌는 경우 대응 */
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);

    return () => {
      observer.disconnect();
      layout.style.removeProperty(HEADER_HEIGHT_VAR);
    };
  }, []);

  /* 측정용 ref와 사용하는 쪽에서 전달한 ref를 함께 연결 */
  const setRef = (node: HTMLElement | null) => {
    headerRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  };

  return (
    <header ref={setRef} data-slot="layout-header" className={cn('sticky top-0 z-40 shrink-0', className)} {...props} />
  );
};

/* 사이드바, 본문, 목차를 가로로 배치 */
export const LayoutBody = ({ className, ...props }: ComponentProps<'div'>) => {
  return <div data-slot="layout-body" className={cn('flex flex-1', className)} {...props} />;
};

/*
 * Sidebar (side, variant, collapsible 사용 가능)
 * 화면 전체 높이로 고정되는 사이드바를 헤더 바로 아래부터 화면 하단까지 차지하도록 조정
 * 모바일에서 사이드바 안의 링크(react-router의 Link 포함)를 선택하면 시트가 자동으로 닫힘
 */
export const LayoutSidebar = ({ className, children, ...props }: ComponentProps<typeof Sidebar>) => {
  const { isMobile, setOpenMobile } = useSidebar();

  /* 모바일에서 사이드바(시트) 안의 링크를 선택하면 시트 닫기 (하위 메뉴 펼치기 등 링크가 아닌 버튼은 제외) */
  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (isMobile && event.target instanceof Element && event.target.closest('a[href]')) setOpenMobile(false);
  };

  return (
    <Sidebar
      className={cn('top-(--layout-header-height,0px)! h-[calc(100svh-var(--layout-header-height,0px))]!', className)}
      {...props}
    >
      {/* display: contents로 Sidebar 내부 배치에 영향 없이 클릭만 감지 */}
      <div className="contents" onClick={handleClick}>
        {children}
      </div>
    </Sidebar>
  );
};

/* SidebarInset (min-w-0 : 넓은 표 등이 있어도 레이아웃 밖으로 넘치지 않도록 처리) */
export const LayoutMain = ({ className, ...props }: ComponentProps<typeof SidebarInset>) => {
  return <SidebarInset className={cn('min-w-0', className)} {...props} />;
};

/*
 * 오른쪽 목차 영역 (본문 제목 목록 등)
 * - 헤더 바로 아래에 고정되고, 내용이 길면 목차 안에서만 따로 스크롤 (끝에 닿아도 본문으로 스크롤이 넘어가지 않음)
 * - 화면이 좁은 경우(xl 미만) 숨김 (숨김 기준은 className으로 변경 가능, 예: lg:flex)
 * - flex, grid 등 display 클래스를 지정하면 숨김이 해제되므로, 내부 배치는 안쪽 요소에 지정
 */
export const LayoutToc = ({ className, ...props }: ComponentProps<'aside'>) => {
  return (
    <aside
      data-slot="layout-toc"
      className={cn(
        'sticky top-(--layout-header-height,0px) hidden h-[calc(100svh-var(--layout-header-height,0px))] shrink-0 flex-col overflow-y-auto overscroll-contain xl:flex',
        className,
      )}
      {...props}
    />
  );
};
