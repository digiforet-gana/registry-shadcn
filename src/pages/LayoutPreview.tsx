import { use, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router';
import { useSyncThemeFromStorage } from '@/hooks/useTheme';
import { loadPlayground } from '@/lib/demos';
import { PREVIEW_MESSAGE, type PreviewValuesMessage, fromSearchParams, isPreviewMessage } from '@/lib/playground';
import { getLayoutItem } from '@/lib/registry';
import NotFoundPage from './NotFound';

/* 레이아웃 상세 페이지의 iframe이 불러오는 페이지 (사이트 헤더, 사이드바 없이 데모만 화면 전체에 표시) */
const LayoutPreviewPage = () => {
  const { name = '' } = useParams();
  const item = getLayoutItem(name);

  /* 부모 페이지에서 테마를 바꾸면 미리보기에도 반영 */
  useSyncThemeFromStorage();

  if (!item) return <NotFoundPage />;

  return <LayoutPreview key={item.name} name={item.name} />;
};

const LayoutPreview = ({ name }: { name: string }) => {
  const [searchParams] = useSearchParams();

  /* 데모 청크를 불러오는 동안 상위 Suspense로 대기 */
  const playground = use(loadPlayground(name));

  /* 초기값은 쿼리 문자열 사용 (새 창에서 열기 등) */
  const [values, setValues] = useState(() => (playground ? fromSearchParams(playground.controls, searchParams) : {}));

  /* 상세 페이지에서 변경한 Props 값을 메시지로 받아서 새로고침 없이 반영 */
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== window.parent) return;
      if (isPreviewMessage(event.data, PREVIEW_MESSAGE.values)) setValues((event.data as PreviewValuesMessage).values);
    };

    window.addEventListener('message', onMessage);

    /* iframe으로 열린 경우, 메시지를 받을 준비가 되었음을 알리고 현재 값 요청 */
    if (window.parent !== window) window.parent.postMessage({ type: PREVIEW_MESSAGE.ready }, window.location.origin);

    return () => window.removeEventListener('message', onMessage);
  }, []);

  if (!playground) return <NotFoundPage />;

  return playground.render(values);
};

export default LayoutPreviewPage;
