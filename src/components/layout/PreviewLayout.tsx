import { ErrorBoundaryOutlet } from './ErrorBoundaryOutlet';

/* 레이아웃 미리보기 전용 (사이트 헤더, 사이드바 없이 화면 전체 사용) */
export const PreviewLayout = () => {
  return (
    <div className="flex min-h-svh flex-col">
      <ErrorBoundaryOutlet />
    </div>
  );
};
