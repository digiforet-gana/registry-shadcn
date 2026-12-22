import type { ComponentProps } from 'react';
import { cn } from 'cn';

/*
 * 헤더 + 본문 + 푸터 구조만 담당하는 레이아웃
 * 높이, 테두리, 배경, 최대 너비, 여백 등 내부 구성은 각 영역의 className과 children으로 직접 작성
 */

/* 화면 전체 높이를 사용하는 세로 배치 */
export const HeaderFooterLayout = ({ className, ...props }: ComponentProps<'div'>) => {
  return <div data-slot="header-footer-layout" className={cn('flex min-h-svh flex-col', className)} {...props} />;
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

/* 남은 높이를 모두 채워서, 본문이 짧아도 푸터가 항상 화면 하단에 위치 */
export const LayoutMain = ({ className, ...props }: ComponentProps<'main'>) => {
  return <main data-slot="layout-main" className={cn('flex flex-1 flex-col', className)} {...props} />;
};

export const LayoutFooter = ({ className, ...props }: ComponentProps<'footer'>) => {
  return <footer data-slot="layout-footer" className={cn('shrink-0', className)} {...props} />;
};
