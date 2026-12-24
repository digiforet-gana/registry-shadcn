import { Fragment } from 'react';
import { definePlayground } from '@/lib/playground';
import { Separator } from '../separator/separator';
import { ScrollArea, ScrollBar } from './scroll-area';

/* 세로 예시: 버전 태그 목록 */
const TAGS = Array.from({ length: 50 }).map((_, i, a) => `v1.2.0-beta.${a.length - i}`);
/* 가로 예시: 카드 목록 */
const CARDS = Array.from({ length: 10 }).map((_, i) => `항목 ${i + 1}`);

/* example 탭의 컨트롤은 세로 목록 예시에만 적용 */
const isHorizontal = (values: Record<string, unknown>) => values.orientation === 'horizontal';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'ScrollArea',
  importPath: '@/components/ui/scroll-area',
  controls: {
    orientation: {
      type: 'select',
      options: ['vertical', 'horizontal'],
      defaultValue: 'vertical',
    },
    type: {
      type: 'select',
      options: ['hover', 'scroll', 'auto', 'always'],
      defaultValue: 'hover',
    },
    scrollHideDelay: {
      type: 'select',
      options: ['0', '300', '600', '1000'],
      defaultValue: '600',
      unit: 'ms',
    },

    /* content: 세로 목록 예시의 구성 요소 */
    title: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
      disabled: { when: (values) => isHorizontal(values) },
    },
    separator: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
      disabled: { when: (values) => isHorizontal(values) },
    },
  },

  render: ({ orientation, type, scrollHideDelay, title, separator }) =>
    orientation === 'horizontal' ? (
      <ScrollArea
        type={type}
        scrollHideDelay={Number(scrollHideDelay)}
        className="w-96 rounded-md border whitespace-nowrap"
      >
        <div className="flex w-max gap-4 p-4">
          {CARDS.map((card) => (
            <div
              key={card}
              className="flex size-32 items-center justify-center rounded-md bg-muted text-sm font-medium"
            >
              {card}
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    ) : (
      <ScrollArea type={type} scrollHideDelay={Number(scrollHideDelay)} className="h-72 w-48 rounded-md border">
        <div className="p-4">
          {title && <h4 className="mb-4 text-sm leading-none font-medium">태그</h4>}
          {TAGS.map((tag) =>
            separator ? (
              <Fragment key={tag}>
                <div className="text-sm">{tag}</div>
                <Separator className="my-2" />
              </Fragment>
            ) : (
              <div key={tag} className="py-1 text-sm">
                {tag}
              </div>
            ),
          )}
        </div>
      </ScrollArea>
    ),

  code: ({ orientation, scrollHideDelay, title, separator }, formatProps) => {
    /* scrollHideDelay는 숫자 prop이므로 직접 출력 (기본값 600) */
    const delayAttr = scrollHideDelay === '600' ? '' : ` scrollHideDelay={${scrollHideDelay}}`;
    const rootAttrs = `${formatProps(['type'])}${delayAttr}`;

    if (orientation === 'horizontal') {
      return [
        `import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';`,
        '',
        `const cards = Array.from({ length: ${CARDS.length} }).map((_, i) => \`항목 \${i + 1}\`);`,
        '',
        `<ScrollArea${rootAttrs} className="w-96 rounded-md border whitespace-nowrap">`,
        '  <div className="flex w-max gap-4 p-4">',
        '    {cards.map((card) => (',
        '      <div key={card} className="flex size-32 items-center justify-center rounded-md bg-muted text-sm font-medium">',
        '        {card}',
        '      </div>',
        '    ))}',
        '  </div>',
        '  <ScrollBar orientation="horizontal" />',
        '</ScrollArea>',
      ].join('\n');
    }

    /* 구분선을 끄면 Fragment / Separator 없이 항목만 표시 */
    const items = separator
      ? [
          '    {tags.map((tag) => (',
          '      <Fragment key={tag}>',
          '        <div className="text-sm">{tag}</div>',
          '        <Separator className="my-2" />',
          '      </Fragment>',
          '    ))}',
        ]
      : [
          '    {tags.map((tag) => (',
          '      <div key={tag} className="py-1 text-sm">',
          '        {tag}',
          '      </div>',
          '    ))}',
        ];

    return [
      ...(separator ? [`import { Fragment } from 'react';`] : []),
      `import { ScrollArea } from '@/components/ui/scroll-area';`,
      ...(separator ? [`import { Separator } from '@/components/ui/separator';`] : []),
      '',
      `const tags = Array.from({ length: ${TAGS.length} }).map((_, i, a) => \`v1.2.0-beta.\${a.length - i}\`);`,
      '',
      `<ScrollArea${rootAttrs} className="h-72 w-48 rounded-md border">`,
      '  <div className="p-4">',
      ...(title ? ['    <h4 className="mb-4 text-sm leading-none font-medium">태그</h4>'] : []),
      ...items,
      '  </div>',
      '</ScrollArea>',
    ].join('\n');
  },
});
