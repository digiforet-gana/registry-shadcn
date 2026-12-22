import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router';
import { PageLayout } from './components/layout/PageLayout';
import { PreviewLayout } from './components/layout/PreviewLayout';
import { useReloadOnNewVersion } from './hooks/feature/useReloadOnNewVersion';
import { getWidgetItem } from './lib/registry';

const HomePage = lazy(() => import('./pages/Home'));
const ComponentPage = lazy(() => import('./pages/Component'));
const LayoutPage = lazy(() => import('./pages/Layout'));
const LayoutPreviewPage = lazy(() => import('./pages/LayoutPreview'));
const NotFoundPage = lazy(() => import('./pages/NotFound'));

const Router = () => {
  /* 새 버전 배포가 감지된 경우, 다음 페이지 이동 시 자동 새로고침 */
  useReloadOnNewVersion();

  return (
    <Suspense fallback={null}>
      <Routes>
        <Route element={<PageLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/components/:name" element={<ComponentPage />} />
          <Route path="/widgets/:name" element={<ComponentPage getItem={getWidgetItem} />} />
          <Route path="/layouts/:name" element={<LayoutPage />} />

          {/* 등록되지 않은 경로 접속 시 NotFound 페이지로 이동 */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* 레이아웃 상세 페이지의 iframe에서 불러오는 미리보기 (사이트 레이아웃 미적용) */}
        <Route element={<PreviewLayout />}>
          {/* 레이아웃 데모의 메뉴 경로(/preview/:name/menu-1 등)도 같은 미리보기 페이지에서 처리 */}
          <Route path="/preview/:name/*" element={<LayoutPreviewPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default Router;
