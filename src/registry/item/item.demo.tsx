import { Fragment } from 'react';
import { BadgeCheckIcon, ChevronRightIcon, EllipsisVerticalIcon } from 'lucide-react';
import { definePlayground, formatDataArray } from '@/lib/playground';
import { Button } from '../button/button';
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from './item';

const IMAGE = 'https://github.com/shadcn.png';
/* header / footer를 켰을 때 항목 위 / 아래에 표시할 문구 */
const HEADER = '설정';
const FOOTER = '마지막 수정: 어제';
/* ItemGroup으로 묶어 보여줄 항목 목록 */
const ITEMS = [
  { title: '계정 설정', description: '프로필 정보와 보안 설정을 관리합니다.' },
  { title: '알림', description: '받을 알림의 종류와 방법을 정합니다.' },
  { title: '결제', description: '결제 수단과 청구 내역을 확인합니다.' },
];

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Item',
  importPath: '@/components/ui/item',
  controls: {
    /* basic: Item 패밀리의 props */
    variant: {
      type: 'select',
      options: ['default', 'outline', 'muted'],
      defaultValue: 'default',
    },
    size: {
      type: 'select',
      options: ['default', 'sm', 'xs'],
      defaultValue: 'default',
    },
    mediaVariant: {
      type: 'select',
      options: ['default', 'icon', 'image'],
      defaultValue: 'default',
      disabled: { when: (values) => values.media !== true },
    },

    /* content: 항목 안에 넣는 예시 구성 */
    media: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    title: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    description: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    actions: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    /* 항목 위 / 아래에 한 줄을 모두 차지하는 영역 (ItemHeader / ItemFooter) */
    header: {
      type: 'boolean',
      defaultValue: false,
      group: 'content',
    },
    footer: {
      type: 'boolean',
      defaultValue: false,
      group: 'content',
    },
    link: {
      type: 'boolean',
      defaultValue: false,
      group: 'content',
    },

    /* group: 여러 항목을 묶는 예시 구성 (ItemGroup) */
    separator: {
      type: 'boolean',
      defaultValue: true,
      group: 'group',
    },
  },

  render: ({
    variant,
    size,
    mediaVariant,
    media,
    title: hasTitle,
    description,
    actions,
    header,
    footer,
    link,
    separator,
  }) => {
    const renderContent = (title: string, itemDescription: string) => (
      <>
        {header && <ItemHeader className="text-xs text-muted-foreground">{HEADER}</ItemHeader>}
        {/* image variant는 이미지, 나머지는 아이콘을 넣어 표시 */}
        {media && (
          <ItemMedia variant={mediaVariant}>
            {mediaVariant === 'image' ? <img src={IMAGE} alt="shadcn" /> : <BadgeCheckIcon />}
          </ItemMedia>
        )}
        {(hasTitle || description) && (
          <ItemContent>
            {hasTitle && <ItemTitle>{title}</ItemTitle>}
            {description && <ItemDescription>{itemDescription}</ItemDescription>}
          </ItemContent>
        )}
        {actions && (
          <ItemActions>
            {/* 링크 안에는 버튼을 넣을 수 없으므로 화살표 아이콘만 표시 */}
            {link ? (
              <ChevronRightIcon className="size-4" />
            ) : (
              <Button variant="ghost" size="icon-sm" aria-label="더보기" onClick={() => {}}>
                <EllipsisVerticalIcon />
              </Button>
            )}
          </ItemActions>
        )}
        {footer && <ItemFooter className="text-xs text-muted-foreground">{FOOTER}</ItemFooter>}
      </>
    );

    /* 항목 사이에는 ItemSeparator로 구분선 표시 */
    return (
      <ItemGroup className="max-w-md">
        {ITEMS.map((item, index) => (
          <Fragment key={item.title}>
            {separator && index > 0 && <ItemSeparator />}
            {link ? (
              <Item variant={variant} size={size} asChild>
                <a href="#" onClick={(event) => event.preventDefault()}>
                  {renderContent(item.title, item.description)}
                </a>
              </Item>
            ) : (
              <Item variant={variant} size={size}>
                {renderContent(item.title, item.description)}
              </Item>
            )}
          </Fragment>
        ))}
      </ItemGroup>
    );
  },

  code: ({
    variant,
    size,
    mediaVariant,
    media,
    title: hasTitle,
    description,
    actions,
    header,
    footer,
    link,
    separator,
  }) => {
    /* 구분선이 없으면 Fragment 없이 Item에 key 지정 */
    const keyAttr = separator ? '' : ' key={item.title}';
    const attrs = `${keyAttr}${variant === 'default' ? '' : ` variant="${variant}"`}${size === 'default' ? '' : ` size="${size}"`}${link ? ' asChild' : ''}`;
    const isImage = mediaVariant === 'image';
    /* ItemMedia의 variant 기본값은 default */
    const mediaLines = media
      ? [
          `<ItemMedia${mediaVariant === 'default' ? '' : ` variant="${mediaVariant}"`}>`,
          isImage ? `  <img src="${IMAGE}" alt="shadcn" />` : '  <BadgeCheckIcon />',
          '</ItemMedia>',
        ]
      : [];
    const actionLines = !actions
      ? []
      : link
        ? ['<ItemActions>', '  <ChevronRightIcon className="size-4" />', '</ItemActions>']
        : [
            '<ItemActions>',
            '  <Button variant="ghost" size="icon-sm" aria-label="더보기" onClick={() => {}}>',
            '    <EllipsisVerticalIcon />',
            '  </Button>',
            '</ItemActions>',
          ];
    const hasContent = hasTitle || description;
    const body = [
      ...(header ? [`<ItemHeader className="text-xs text-muted-foreground">${HEADER}</ItemHeader>`] : []),
      ...mediaLines,
      ...(hasContent ? ['<ItemContent>'] : []),
      ...(hasTitle ? ['  <ItemTitle>{item.title}</ItemTitle>'] : []),
      ...(description ? ['  <ItemDescription>{item.description}</ItemDescription>'] : []),
      ...(hasContent ? ['</ItemContent>'] : []),
      ...actionLines,
      ...(footer ? [`<ItemFooter className="text-xs text-muted-foreground">${FOOTER}</ItemFooter>`] : []),
    ];
    const itemLines = [
      `<Item${attrs}>`,
      ...(link ? ['  <a href="#">', ...body.map((line) => `    ${line}`), '  </a>'] : body.map((line) => `  ${line}`)),
      '</Item>',
    ];
    const icons = [
      ...(media && !isImage ? ['BadgeCheckIcon'] : []),
      ...(actions ? [link ? 'ChevronRightIcon' : 'EllipsisVerticalIcon'] : []),
    ];
    const components = [
      'Item',
      ...(actions ? ['ItemActions'] : []),
      ...(hasContent ? ['ItemContent'] : []),
      ...(description ? ['ItemDescription'] : []),
      ...(footer ? ['ItemFooter'] : []),
      'ItemGroup',
      ...(header ? ['ItemHeader'] : []),
      ...(media ? ['ItemMedia'] : []),
      ...(separator ? ['ItemSeparator'] : []),
      ...(hasTitle ? ['ItemTitle'] : []),
    ];
    const data = description ? ITEMS : ITEMS.map(({ title }) => ({ title }));

    return [
      ...(separator ? [`import { Fragment } from 'react';`] : []),
      ...(icons.length ? [`import { ${icons.join(', ')} } from 'lucide-react';`] : []),
      ...(actions && !link ? [`import { Button } from '@/components/ui/button';`] : []),
      'import {',
      ...components.map((name) => `  ${name},`),
      `} from '@/components/ui/item';`,
      '',
      ...formatDataArray('items', data),
      '',
      '<ItemGroup className="max-w-md">',
      ...(separator
        ? [
            '  {items.map((item, index) => (',
            '    <Fragment key={item.title}>',
            /* 항목 사이에는 ItemSeparator로 구분선 표시 */
            '      {index > 0 && <ItemSeparator />}',
            ...itemLines.map((line) => `      ${line}`),
            '    </Fragment>',
            '  ))}',
          ]
        : ['  {items.map((item) => (', ...itemLines.map((line) => `    ${line}`), '  ))}']),
      '</ItemGroup>',
    ].join('\n');
  },
});
