import type { ComponentProps } from 'react';
import { cn } from 'cn';

/*
 * 로그인, 회원가입 등 인증 화면 구조만 담당하는 레이아웃
 * - 가운데 정렬형 : LayoutMain만 사용
 * - 좌우 분할형 : LayoutAside를 함께 사용 (LayoutMain 앞에 두면 왼쪽, 뒤에 두면 오른쪽에 배치)
 * - 폼 너비, 이미지, 배경, 여백 등 내부 구성은 각 영역의 className과 children으로 직접 작성
 */

/* 화면 전체 높이 사용 (LayoutAside가 있는 경우 lg 이상에서 2단으로 분할) */
export const AuthLayout = ({ className, ...props }: ComponentProps<'div'>) => {
  return (
    <div
      data-slot="auth-layout"
      className={cn('grid min-h-svh lg:has-data-[slot=layout-aside]:grid-cols-2', className)}
      {...props}
    />
  );
};

/* 내용(폼 등)을 화면 정중앙에 배치 (폼 너비는 children에 직접 지정, 예: w-full max-w-sm) */
export const LayoutMain = ({ className, ...props }: ComponentProps<'main'>) => {
  return (
    <main data-slot="layout-main" className={cn('flex flex-col items-center justify-center', className)} {...props} />
  );
};

/*
 * 이미지, 브랜드 소개 등을 표시하는 영역
 * - 화면이 좁은 경우(lg 미만) 숨김 (숨김 기준은 className으로 변경 가능, 예: md:block)
 * - flex, grid 등 display 클래스를 지정하면 숨김이 해제되므로, 내부 배치는 안쪽 요소에 지정
 * - 폼이 길어서 스크롤해도 화면에 고정 (이미지는 absolute inset-0 등으로 영역 전체를 채워서 사용)
 */
export const LayoutAside = ({ className, ...props }: ComponentProps<'aside'>) => {
  return (
    <aside
      data-slot="layout-aside"
      className={cn('relative hidden overflow-hidden lg:sticky lg:top-0 lg:block lg:h-svh', className)}
      {...props}
    />
  );
};
