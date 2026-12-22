import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';

const CHECK_INTERVAL = 5 * 60 * 1000;

/* 새 버전 배포가 감지되면, 사용자 작업을 방해하지 않도록 다음 페이지 이동 시점에 새로고침해서 최신 버전 적용 (빌드 결과물에서만 동작) */
export const useReloadOnNewVersion = () => {
  const { pathname } = useLocation();

  const detectedPathRef = useRef<string | null>(null);
  const [hasUpdate, setHasUpdate] = useState(false);

  /* 서버에 배포된 버전(version.json)과 현재 실행 중인 버전을 비교해 새 버전 배포 여부 확인 */
  useEffect(() => {
    if (!import.meta.env.PROD || hasUpdate) return;

    const check = async () => {
      try {
        const res = await fetch(`${import.meta.env.BASE_URL}version.json`, { cache: 'no-store' });
        if (!res.ok) return;

        const { version } = (await res.json()) as { version: string };
        if (version !== __APP_VERSION__) setHasUpdate(true);
      } catch {
        /* 네트워크 오류 등은 무시하고 다음 확인 때 재시도 */
      }
    };

    /* 다른 탭에 있다가 돌아왔을 때 + 주기적으로 확인 */
    const onVisibilityChange = () => document.visibilityState === 'visible' && check();
    const timer = setInterval(check, CHECK_INTERVAL);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [hasUpdate]);

  /* 감지 시점의 경로를 기억해두고, 경로가 바뀌면 새로고침 */
  useEffect(() => {
    if (!hasUpdate) return;

    if (detectedPathRef.current === null) {
      detectedPathRef.current = pathname;
      return;
    }
    if (pathname !== detectedPathRef.current) window.location.reload();
  }, [hasUpdate, pathname]);
};
