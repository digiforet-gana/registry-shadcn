import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};

/*
 * 현재 URL의 해시 값 (해시 링크로 이동하면 갱신)
 * 레이아웃 데모에서 선택한 메뉴를 표시하는 데 사용 (실제 사용 시 pathname으로 판단하는 것과 같은 방식으로,
 * 모바일 시트가 닫히면서 메뉴가 다시 그려져도 선택 상태 유지)
 */
export const useLocationHash = () => useSyncExternalStore(subscribe, () => window.location.hash);
