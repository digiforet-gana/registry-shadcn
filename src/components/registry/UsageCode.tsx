import { useEffect, useState } from 'react';
import { CheckIcon, CopyIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

/* 복사 결과를 표시하는 시간 */
const RESULT_DURATION = 2000;

type CopyResult = { status: 'idle' } | { status: 'copied' | 'failed'; at: number };

/*
 * 클립보드 API는 보안 컨텍스트(https, localhost)에서만 사용 가능
 * IP 주소(http://192.168...)로 접속한 경우 등에는 예전 방식(execCommand)으로 복사
 */
const copyText = async (text: string) => {
  if (window.isSecureContext && navigator.clipboard) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.append(textarea);
  textarea.select();

  try {
    if (!document.execCommand('copy')) throw new Error('복사 실패');
  } finally {
    textarea.remove();
  }
};

export const UsageCode = ({ code }: { code: string }) => {
  /* at : 복사할 때마다 바뀌어, 연속으로 복사해도 표시 시간이 다시 시작되도록 함 */
  const [result, setResult] = useState<CopyResult>({ status: 'idle' });

  /* 일정 시간 후 원래 상태로 되돌림 */
  useEffect(() => {
    if (result.status === 'idle') return;

    const timer = setTimeout(() => setResult({ status: 'idle' }), RESULT_DURATION);
    return () => clearTimeout(timer);
  }, [result]);

  const handleCopy = async () => {
    try {
      await copyText(code);
      setResult({ status: 'copied', at: Date.now() });
    } catch {
      setResult({ status: 'failed', at: Date.now() });
    }
  };

  return (
    <div className="relative">
      <pre className="overflow-x-auto rounded-lg bg-muted p-4 pt-12 text-sm">
        <code>{code}</code>
      </pre>
      <Button variant="outline" size="sm" className="absolute top-2 right-2 bg-background" onClick={handleCopy}>
        {result.status === 'copied' && (
          <>
            <CheckIcon data-icon="inline-start" className="text-green-600" />
            Copied
          </>
        )}
        {result.status === 'failed' && (
          <>
            <XIcon data-icon="inline-start" className="text-destructive" />
            Copy failed
          </>
        )}
        {result.status === 'idle' && (
          <>
            <CopyIcon data-icon="inline-start" />
            Copy
          </>
        )}
      </Button>
      {/* 화면 낭독기에 복사 결과 안내 */}
      <span role="status" className="sr-only">
        {result.status === 'copied' && '코드를 복사했습니다.'}
        {result.status === 'failed' && '코드를 복사하지 못했습니다.'}
      </span>
    </div>
  );
};
