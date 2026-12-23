import type { MouseEvent } from 'react';
import { SlashIcon } from 'lucide-react';
import { definePlayground } from '@/lib/playground';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../dropdown-menu/dropdown-menu';
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './breadcrumb';

/* 생략 기호(…)를 눌렀을 때 표시할 숨겨진 경로 */
const HIDDEN_ITEMS = ['문서', '테마', 'GitHub'];

/* 데모에서는 링크 이동 방지 */
const preventNavigation = (event: MouseEvent) => event.preventDefault();

/* 구분 기호: children으로 직접 지정하면 해당 아이콘, 생략하면 기본 화살표 아이콘 */
const renderSeparator = (custom: boolean) =>
  custom ? (
    <BreadcrumbSeparator>
      <SlashIcon />
    </BreadcrumbSeparator>
  ) : (
    <BreadcrumbSeparator />
  );
const separatorCode = (custom: boolean) =>
  custom
    ? ['    <BreadcrumbSeparator>', '      <SlashIcon />', '    </BreadcrumbSeparator>']
    : ['    <BreadcrumbSeparator />'];

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Breadcrumb',
  importPath: '@/components/ui/breadcrumb',
  controls: {
    /* separator: 구분 기호를 직접 지정하는 예시 (끄면 기본 화살표 아이콘) */
    customSeparator: {
      type: 'boolean',
      defaultValue: false,
      group: 'separator',
    },
    /* ellipsis: 중간 경로를 생략 기호(…)로 줄이고, 누르면 드롭다운으로 표시하는 예시 */
    ellipsis: {
      type: 'boolean',
      defaultValue: false,
      group: 'ellipsis',
    },
  },

  render: ({ customSeparator, ellipsis }) => {
    const separator = renderSeparator(customSeparator);

    return (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#" onClick={preventNavigation}>
              홈
            </BreadcrumbLink>
          </BreadcrumbItem>
          {ellipsis && (
            <>
              {separator}
              <BreadcrumbItem>
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1" aria-label="경로 더보기">
                    <BreadcrumbEllipsis />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    {HIDDEN_ITEMS.map((item) => (
                      <DropdownMenuItem key={item} onSelect={() => {}}>
                        {item}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </BreadcrumbItem>
            </>
          )}
          {separator}
          <BreadcrumbItem>
            <BreadcrumbLink href="#" onClick={preventNavigation}>
              컴포넌트
            </BreadcrumbLink>
          </BreadcrumbItem>
          {separator}
          <BreadcrumbItem>
            <BreadcrumbPage>브레드크럼</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    );
  },

  code: ({ customSeparator, ellipsis }) => {
    const SEPARATOR_CODE = separatorCode(customSeparator);

    return [
      ...(customSeparator ? [`import { SlashIcon } from 'lucide-react';`] : []),
      `import {`,
      `  Breadcrumb,`,
      ...(ellipsis ? [`  BreadcrumbEllipsis,`] : []),
      `  BreadcrumbItem,`,
      `  BreadcrumbLink,`,
      `  BreadcrumbList,`,
      `  BreadcrumbPage,`,
      `  BreadcrumbSeparator,`,
      `} from '@/components/ui/breadcrumb';`,
      ...(ellipsis
        ? [
            `import {`,
            `  DropdownMenu,`,
            `  DropdownMenuContent,`,
            `  DropdownMenuItem,`,
            `  DropdownMenuTrigger,`,
            `} from '@/components/ui/dropdown-menu';`,
            '',
            `const hiddenItems = [${HIDDEN_ITEMS.map((item) => `'${item}'`).join(', ')}];`,
          ]
        : []),
      '',
      '<Breadcrumb>',
      '  <BreadcrumbList>',
      '    <BreadcrumbItem>',
      '      <BreadcrumbLink href="/">홈</BreadcrumbLink>',
      '    </BreadcrumbItem>',
      ...(ellipsis
        ? [
            ...SEPARATOR_CODE,
            '    <BreadcrumbItem>',
            '      <DropdownMenu>',
            '        <DropdownMenuTrigger className="flex items-center gap-1" aria-label="경로 더보기">',
            '          <BreadcrumbEllipsis />',
            '        </DropdownMenuTrigger>',
            '        <DropdownMenuContent align="start">',
            '          {hiddenItems.map((item) => (',
            '            <DropdownMenuItem key={item} onSelect={() => {}}>',
            '              {item}',
            '            </DropdownMenuItem>',
            '          ))}',
            '        </DropdownMenuContent>',
            '      </DropdownMenu>',
            '    </BreadcrumbItem>',
          ]
        : []),
      ...SEPARATOR_CODE,
      '    <BreadcrumbItem>',
      '      <BreadcrumbLink href="/components">컴포넌트</BreadcrumbLink>',
      '    </BreadcrumbItem>',
      ...SEPARATOR_CODE,
      '    <BreadcrumbItem>',
      '      <BreadcrumbPage>브레드크럼</BreadcrumbPage>',
      '    </BreadcrumbItem>',
      '  </BreadcrumbList>',
      '</Breadcrumb>',
    ].join('\n');
  },
});
