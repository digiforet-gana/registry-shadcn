import type { MouseEvent } from 'react';
import { definePlayground } from '@/lib/playground';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from './pagination';

/* 공식 예제처럼 2페이지가 선택된 상태로 표시 */
const CURRENT_PAGE = 2;
/* 전체 페이지 수 */
const TOTAL_PAGES = 10;

/* 데모에서는 링크 이동 방지 */
const preventNavigation = (event: MouseEvent) => event.preventDefault();

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Pagination',
  importPath: '@/components/ui/pagination',
  controls: {
    size: {
      type: 'select',
      options: ['default', 'xs', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg'],
      defaultValue: 'icon',
    },

    /* ellipsis: 페이지 번호 생략 예시 */
    ellipsis: {
      type: 'boolean',
      defaultValue: true,
      group: 'ellipsis',
    },
    /* buttons: 이전 / 다음 버튼 (PaginationPrevious, PaginationNext) */
    previous: {
      type: 'boolean',
      defaultValue: true,
      group: 'buttons',
    },
    next: {
      type: 'boolean',
      defaultValue: true,
      group: 'buttons',
    },
  },

  render: ({ size, ellipsis, previous, next }) => (
    <Pagination>
      <PaginationContent>
        {previous && (
          <PaginationItem>
            <PaginationPrevious href="#" text="이전" onClick={preventNavigation} />
          </PaginationItem>
        )}
        {Array.from({ length: TOTAL_PAGES }, (_, index) => index + 1).map((page) => {
          /* 생략하지 않으면 모든 페이지, 생략하면 처음 / 마지막 / 현재 ±1 페이지만 번호로 표시 */
          if (!ellipsis || page === 1 || page === TOTAL_PAGES || Math.abs(page - CURRENT_PAGE) <= 1) {
            return (
              <PaginationItem key={page}>
                {/* isActive: 현재 페이지 표시 */}
                <PaginationLink href="#" isActive={page === CURRENT_PAGE} size={size} onClick={preventNavigation}>
                  {page}
                </PaginationLink>
              </PaginationItem>
            );
          }
          /* 현재 ±2 위치에 생략 기호(…)를 한 번씩 표시하고, 나머지 페이지는 생략 */
          if (Math.abs(page - CURRENT_PAGE) === 2) {
            return (
              <PaginationItem key={page}>
                <PaginationEllipsis />
              </PaginationItem>
            );
          }
          return null;
        })}
        {next && (
          <PaginationItem>
            <PaginationNext href="#" text="다음" onClick={preventNavigation} />
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  ),

  code: ({ ellipsis, previous, next }, formatProps) => {
    const sizeAttr = formatProps(['size']);
    const link = [
      '<PaginationItem key={page}>',
      `  <PaginationLink href="#" isActive={page === currentPage}${sizeAttr} onClick={preventNavigation}>`,
      '    {page}',
      '  </PaginationLink>',
      '</PaginationItem>',
    ];
    /* 생략 기호를 쓰면 페이지마다 번호 / 생략 기호 / 생략을 나눠 표시, 아니면 모든 페이지 번호 표시 */
    const pages = ellipsis
      ? [
          '{Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => {',
          '  /* 처음 / 마지막 / 현재 ±1 페이지는 번호로 표시 */',
          '  if (page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1) {',
          '    return (',
          ...link.map((line) => `      ${line}`),
          '    );',
          '  }',
          '  /* 현재 ±2 위치에 생략 기호(…)를 한 번씩 표시하고, 나머지 페이지는 생략 */',
          '  if (Math.abs(page - currentPage) === 2) {',
          '    return (',
          '      <PaginationItem key={page}>',
          '        <PaginationEllipsis />',
          '      </PaginationItem>',
          '    );',
          '  }',
          '  return null;',
          '})}',
        ]
      : [
          '{Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (',
          ...link.map((line) => `  ${line}`),
          '))}',
        ];

    return [
      `import type { MouseEvent } from 'react';`,
      'import {',
      '  Pagination,',
      '  PaginationContent,',
      ...(ellipsis ? ['  PaginationEllipsis,'] : []),
      '  PaginationItem,',
      '  PaginationLink,',
      ...(next ? ['  PaginationNext,'] : []),
      ...(previous ? ['  PaginationPrevious,'] : []),
      `} from '@/components/ui/pagination';`,
      '',
      '/* 예시에서는 링크 이동 방지 (실제로는 href에 페이지 주소를 지정하거나 onClick에서 페이지 변경) */',
      'const preventNavigation = (event: MouseEvent) => event.preventDefault();',
      '',
      `const currentPage = ${CURRENT_PAGE};`,
      `const totalPages = ${TOTAL_PAGES};`,
      '',
      '<Pagination>',
      '  <PaginationContent>',
      ...(previous
        ? [
            '    <PaginationItem>',
            '      <PaginationPrevious href="#" text="이전" onClick={preventNavigation} />',
            '    </PaginationItem>',
          ]
        : []),
      ...pages.map((line) => `    ${line}`),
      ...(next
        ? [
            '    <PaginationItem>',
            '      <PaginationNext href="#" text="다음" onClick={preventNavigation} />',
            '    </PaginationItem>',
          ]
        : []),
      '  </PaginationContent>',
      '</Pagination>',
    ].join('\n');
  },
});
