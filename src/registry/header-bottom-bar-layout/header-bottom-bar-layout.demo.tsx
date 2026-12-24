import { definePlayground } from '@/lib/playground';
import { cn } from '@/lib/utils';
import { HeaderBottomBarLayout, LayoutBottomBar, LayoutHeader, LayoutMain } from './header-bottom-bar-layout';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'HeaderBottomBarLayout',
  importPath: '@/components/ui/header-bottom-bar-layout',
  controls: {
    sticky: {
      type: 'boolean',
      defaultValue: true,
    },
    hideOnDesktop: {
      type: 'boolean',
      defaultValue: false,
    },

    /* content: 스크롤 동작을 확인하기 위한 예시 내용 (컴포넌트의 prop 아님) */
    longContent: {
      type: 'boolean',
      defaultValue: false,
      group: 'content',
    },
  },
  render: ({ sticky, hideOnDesktop, longContent }) => (
    <HeaderBottomBarLayout>
      <LayoutHeader sticky={sticky} className="border-b bg-background p-4 text-center">
        Header
      </LayoutHeader>

      {/* longContent인 경우 스크롤이 생기도록 본문 높이만 늘림 */}
      <LayoutMain className={longContent ? 'min-h-[200svh]' : undefined} />

      <LayoutBottomBar className={cn('border-t bg-background', hideOnDesktop && 'md:hidden')}>
        <div className="p-4 text-center">Bottom Bar</div>
      </LayoutBottomBar>
    </HeaderBottomBarLayout>
  ),
  code: ({ hideOnDesktop, longContent }, formatProps) => `import {
  HeaderBottomBarLayout,
  LayoutBottomBar,
  LayoutHeader,
  LayoutMain,
} from '@/components/ui/header-bottom-bar-layout';

/* 아이폰 하단 안전 영역 여백 적용을 위해 index.html의 viewport meta에 viewport-fit=cover 추가 필요 */
/* <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" /> */

<HeaderBottomBarLayout>
  <LayoutHeader${formatProps(['sticky'])} className="border-b bg-background p-4 text-center">Header</LayoutHeader>

  {/* 본문 내용${longContent ? ' (예시: 스크롤이 생기도록 높이만 늘림)' : ''} */}
  <LayoutMain${longContent ? ' className="min-h-[200svh]"' : ''} />

  {/* 높이, 여백은 안쪽 요소에 지정 */}
  <LayoutBottomBar className="border-t bg-background${hideOnDesktop ? ' md:hidden' : ''}">
    <div className="p-4 text-center">Bottom Bar</div>
  </LayoutBottomBar>
</HeaderBottomBarLayout>`,
});
