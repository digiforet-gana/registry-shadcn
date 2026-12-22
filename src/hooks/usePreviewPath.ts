import { useLocation, useParams } from 'react-router';

/*
 * 레이아웃 미리보기(/preview/:name/*) 안에서 메뉴 경로를 다루기 위한 훅 (사이트 전용)
 * Usage 코드의 메뉴 경로(/menu-1 등)를 미리보기 경로 아래에서 그대로 사용할 수 있도록 변환
 * - pathname : 미리보기 경로를 뺀 현재 경로 (예: /preview/docs-layout/menu-1 → /menu-1)
 * - toPreviewPath : 메뉴 경로를 미리보기 경로로 변환 (예: /menu-1 → /preview/docs-layout/menu-1)
 */
export const usePreviewPath = () => {
  const { name = '' } = useParams();
  const { pathname } = useLocation();

  const basePath = `/preview/${name}`;

  return {
    pathname: pathname.slice(basePath.length) || '/',
    toPreviewPath: (path: string) => `${basePath}${path}`,
  };
};
