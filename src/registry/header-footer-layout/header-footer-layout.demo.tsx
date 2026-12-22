import { definePlayground } from '@/lib/playground';
import { HeaderFooterLayout, LayoutFooter, LayoutHeader, LayoutMain } from './header-footer-layout';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'HeaderFooterLayout',
  importPath: '@/components/ui/header-footer-layout',
  controls: {
    /* LayoutHeader의 상단 고정 여부 */
    sticky: { type: 'boolean', defaultValue: true },
    /* 미리보기 본문을 길게 표시 (컴포넌트 prop 아님, 본문 길이에 따른 푸터 위치와 헤더 고정 동작 확인용) */
    longContent: { type: 'boolean', defaultValue: false },
  },
  render: ({ sticky, longContent }) => (
    <HeaderFooterLayout>
      <LayoutHeader sticky={sticky} className="border-b bg-background p-4 text-center">
        Header
      </LayoutHeader>

      {/* longContent인 경우 스크롤이 생기도록 본문 높이만 늘림 */}
      <LayoutMain className={longContent ? 'min-h-[200svh]' : undefined} />

      <LayoutFooter className="border-t p-4 text-center">Footer</LayoutFooter>
    </HeaderFooterLayout>
  ),
  code: ({ longContent }, formatProps) => `import {
  HeaderFooterLayout,
  LayoutFooter,
  LayoutHeader,
  LayoutMain,
} from '@/components/ui/header-footer-layout';

<HeaderFooterLayout>
  <LayoutHeader${formatProps(['sticky'])} className="border-b bg-background p-4 text-center">Header</LayoutHeader>

  {/* 본문 내용${longContent ? ' (예시: 스크롤이 생기도록 높이만 늘림)' : ''} */}
  <LayoutMain${longContent ? ' className="min-h-[200svh]"' : ''} />

  <LayoutFooter className="border-t p-4 text-center">Footer</LayoutFooter>
</HeaderFooterLayout>`,
});
