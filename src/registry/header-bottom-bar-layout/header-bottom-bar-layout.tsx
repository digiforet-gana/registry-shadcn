import type { ComponentProps } from 'react';
import { cn } from 'cn';

/*
 * 헤더 + 본문 + 하단 고정 바(모바일 앱 탭 메뉴 등) 구조만 담당하는 레이아웃
 * 높이, 테두리, 배경, 최대 너비, 여백 등 내부 구성은 각 영역의 className과 children으로 직접 작성
 */

/* 화면 전체 높이를 사용하는 세로 배치 */
export const HeaderBottomBarLayout = ({ className, ...props }: ComponentProps<'div'>) => {
  return <div data-slot="header-bottom-bar-layout" className={cn('flex min-h-svh flex-col', className)} {...props} />;
};

/* sticky : 스크롤해도 화면 상단에 고정 (본문 위에 겹치므로 배경색 지정 필요) */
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

/* 남은 높이를 모두 채워서, 본문이 짧아도 하단 바가 항상 화면 하단에 위치 */
export const LayoutMain = ({ className, ...props }: ComponentProps<'main'>) => {
  return <main data-slot="layout-main" className={cn('flex flex-1 flex-col', className)} {...props} />;
};

/*
 * 화면 하단에 고정되는 바 (본문 위에 겹치므로 배경색 지정 필요)
 * - fixed 대신 sticky를 사용해 문서 흐름 안에 위치하므로, 본문 끝이 하단 바에 가려지지 않음
 * - 아이폰 홈 인디케이터 영역만큼 하단 여백 적용 (index.html의 viewport meta에 viewport-fit=cover 필요)
 * - 높이, 여백은 이 요소가 아닌 안쪽 요소에 지정 (py-* 등을 지정하면 안전 영역 여백이 덮어씌워짐)
 */
export const LayoutBottomBar = ({ className, ...props }: ComponentProps<'div'>) => {
  return (
    <div
      data-slot="layout-bottom-bar"
      className={cn('sticky bottom-0 z-40 shrink-0 pb-[env(safe-area-inset-bottom)]', className)}
      {...props}
    />
  );
};
