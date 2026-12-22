import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ErrorBoundary } from 'react-error-boundary';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import App from './App';
import { ErrorFallback } from './components/fallback/ErrorFallback';
import './styles/index.css';
import './styles/tailwind.css';

/* 배포 후 이전 버전의 청크 파일을 불러오지 못하면 새로고침해서 최신 버전 로드 (10초 내 반복 시 무한 새로고침 방지를 위해 에러 화면 표시) */
window.addEventListener('vite:preloadError', (event) => {
  const RELOAD_KEY = 'preload-error-reloaded-at';

  try {
    const lastReloadedAt = Number(sessionStorage.getItem(RELOAD_KEY) ?? 0);
    if (Date.now() - lastReloadedAt < 10_000) return;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    return;
  }

  event.preventDefault();
  window.location.reload();
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary
      fallback={
        <div className="flex min-h-screen flex-col">
          <ErrorFallback />
        </div>
      }
    >
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
