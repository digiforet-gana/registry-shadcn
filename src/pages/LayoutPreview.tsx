import { use } from 'react';
import { useParams, useSearchParams } from 'react-router';
import { useSyncThemeFromStorage } from '@/hooks/useTheme';
import { loadPlayground } from '@/lib/demos';
import { fromSearchParams } from '@/lib/playground';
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

  if (!playground) return <NotFoundPage />;

  /* 상세 페이지에서 변경한 Props 값은 쿼리 문자열로 전달됨 */
  return playground.render(fromSearchParams(playground.controls, searchParams));
};

export default LayoutPreviewPage;
