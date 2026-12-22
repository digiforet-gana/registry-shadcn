import { ErrorBoundary } from 'react-error-boundary';
import { Outlet, useLocation } from 'react-router';
import { ErrorFallback } from '@/components/fallback/ErrorFallback';

/* 에러 발생 시, 공통 레이아웃을 유지한 채 에러 화면 표시 */
export const ErrorBoundaryOutlet = () => {
  const { pathname } = useLocation();

  return (
    <ErrorBoundary FallbackComponent={ErrorFallback} resetKeys={[pathname]}>
      <Outlet />
    </ErrorBoundary>
  );
};
