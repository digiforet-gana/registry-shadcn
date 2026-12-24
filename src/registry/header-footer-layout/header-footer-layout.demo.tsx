import { definePlayground } from '@/lib/playground';
import { HeaderFooterLayout, LayoutFooter, LayoutHeader, LayoutMain } from './header-footer-layout';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'HeaderFooterLayout',
  importPath: '@/components/ui/header-footer-layout',
  controls: {
    sticky: {
      type: 'boolean',
      defaultValue: true,
    },

    /* content: 스크롤 동작을 확인하기 위한 예시 내용 (컴포넌트의 prop 아님) */
    longContent: {
      type: 'boolean',
      defaultValue: false,
      group: 'content',
    },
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
