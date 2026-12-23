import { EllipsisVerticalIcon } from 'lucide-react';
import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card';

const IMAGE_SRC = 'https://avatar.vercel.sh/shadcn1';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Card',
  importPath: '@/components/ui/card',
  controls: {
    /* basic: Card 자체의 props */
    size: {
      type: 'select',
      options: ['default', 'sm'],
      defaultValue: 'default',
    },

    /* image: 맨 위 커버 이미지 (맨 위에 두면 상단 여백이 사라지고 모서리가 카드에 맞춰 둥글게 처리됨) */
    image: {
      type: 'boolean',
      defaultValue: true,
      group: 'image',
    },
    /* action: 헤더 우측 동작 버튼 (CardAction) */
    action: {
      type: 'boolean',
      defaultValue: true,
      group: 'action',
    },
    /* footer: 하단 영역 (CardFooter) */
    footer: { type: 'boolean', defaultValue: true, group: 'footer' },
  },

  render: ({ size, image, action, footer }) => (
    <Card size={size} className="w-full max-w-sm">
      {image && <img src={IMAGE_SRC} alt="커버 이미지" className="aspect-video w-full object-cover" />}
      <CardHeader>
        <CardTitle>카드 제목</CardTitle>
        <CardDescription>카드 설명</CardDescription>
        {action && (
          <CardAction>
            <Button variant="ghost" size="icon-sm" aria-label="더보기" onClick={() => {}}>
              <EllipsisVerticalIcon />
            </Button>
          </CardAction>
        )}
      </CardHeader>
      <CardContent>
        <p>카드 내용</p>
      </CardContent>
      {footer && (
        <CardFooter>
          <p>카드 푸터</p>
        </CardFooter>
      )}
    </Card>
  ),

  code: ({ image, action, footer }, formatProps) => {
    const components = [
      'Card',
      ...(action ? ['CardAction'] : []),
      'CardContent',
      'CardDescription',
      ...(footer ? ['CardFooter'] : []),
      'CardHeader',
      'CardTitle',
    ];

    return [
      ...(action
        ? [`import { EllipsisVerticalIcon } from 'lucide-react';`, `import { Button } from '@/components/ui/button';`]
        : []),
      `import { ${components.join(', ')} } from '@/components/ui/card';`,
      '',
      `<Card${formatProps(['size'])} className="w-full max-w-sm">`,
      ...(image ? [`  <img src="${IMAGE_SRC}" alt="커버 이미지" className="aspect-video w-full object-cover" />`] : []),
      '  <CardHeader>',
      '    <CardTitle>카드 제목</CardTitle>',
      '    <CardDescription>카드 설명</CardDescription>',
      ...(action
        ? [
            '    <CardAction>',
            '      <Button variant="ghost" size="icon-sm" aria-label="더보기" onClick={() => {}}>',
            '        <EllipsisVerticalIcon />',
            '      </Button>',
            '    </CardAction>',
          ]
        : []),
      '  </CardHeader>',
      '  <CardContent>',
      '    <p>카드 내용</p>',
      '  </CardContent>',
      ...(footer ? ['  <CardFooter>', '    <p>카드 푸터</p>', '  </CardFooter>'] : []),
      '</Card>',
    ].join('\n');
  },
});
