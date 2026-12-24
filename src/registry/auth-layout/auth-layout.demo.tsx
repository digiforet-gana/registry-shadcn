import { definePlayground } from '@/lib/playground';
import { cn } from '@/lib/utils';
import { AuthLayout, LayoutAside, LayoutMain } from './auth-layout';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'AuthLayout',
  importPath: '@/components/ui/auth-layout',
  controls: {
    aside: {
      type: 'select',
      options: ['none', 'left', 'right'],
      defaultValue: 'none',
    },

    /* content: 스크롤 동작을 확인하기 위한 예시 내용 (컴포넌트의 prop 아님) */
    longContent: {
      type: 'boolean',
      defaultValue: false,
      group: 'content',
    },
  },
  render: ({ aside, longContent }) => {
    const layoutAside = (
      <LayoutAside className="bg-muted">
        <div className="absolute inset-0 flex items-center justify-center">Aside</div>
      </LayoutAside>
    );

    return (
      <AuthLayout>
        {aside === 'left' && layoutAside}

        <LayoutMain className="p-4">
          {/* longContent인 경우 스크롤이 생기도록 폼 높이만 늘림 */}
          <div
            className={cn(
              'flex h-80 w-full max-w-sm items-center justify-center rounded-lg border',
              longContent && 'h-auto min-h-[200svh]',
            )}
          >
            Form
          </div>
        </LayoutMain>

        {aside === 'right' && layoutAside}
      </AuthLayout>
    );
  },
  code: ({ aside, longContent }) => {
    const layoutAside = `<LayoutAside className="bg-muted">
    {/* 이미지, 브랜드 소개 등 (lg 미만에서는 숨겨짐, 내부 배치는 안쪽 요소에 지정) */}
    <div className="absolute inset-0 flex items-center justify-center">Aside</div>
  </LayoutAside>`;
    /* longContent인 경우 h-80 대신 min-h-[200svh] (render에서 cn으로 병합한 결과와 동일) */
    const main = `<LayoutMain className="p-4">
    {/* 폼 너비는 직접 지정${longContent ? ' (예시: 스크롤이 생기도록 높이만 늘림)' : ''} */}
    <div className="flex ${longContent ? 'min-h-[200svh]' : 'h-80'} w-full max-w-sm items-center justify-center rounded-lg border">Form</div>
  </LayoutMain>`;

    const children = { none: [main], left: [layoutAside, main], right: [main, layoutAside] }[aside];

    return `import { AuthLayout, ${aside === 'none' ? '' : 'LayoutAside, '}LayoutMain } from '@/components/ui/auth-layout';

<AuthLayout>
  ${children.join('\n\n  ')}
</AuthLayout>`;
  },
});
