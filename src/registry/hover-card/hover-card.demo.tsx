import { definePlayground } from '@/lib/playground';
import { Avatar, AvatarFallback, AvatarImage } from '../avatar/avatar';
import { Button } from '../button/button';
import { HoverCard, HoverCardContent, HoverCardTrigger } from './hover-card';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'HoverCard',
  importPath: '@/components/ui/hover-card',
  controls: {
    /* basic: HoverCard 자체의 props */
    side: {
      type: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      defaultValue: 'bottom',
    },
    sideOffset: {
      type: 'select',
      options: ['0', '4', '8', '16'],
      defaultValue: '4',
      unit: 'px',
    },
    align: {
      type: 'select',
      options: ['start', 'center', 'end'],
      defaultValue: 'center',
    },
    alignOffset: {
      type: 'select',
      options: ['0', '4', '8', '16'],
      defaultValue: '0',
      unit: 'px',
    },
    openDelay: {
      type: 'select',
      options: ['0', '300', '700'],
      defaultValue: '700',
      unit: 'ms',
    },
    closeDelay: {
      type: 'select',
      options: ['0', '300', '700'],
      defaultValue: '300',
      unit: 'ms',
    },
    defaultOpen: { type: 'boolean', defaultValue: false },

    /* content: 카드 안에 넣는 예시 구성 (이름과 소개는 항상 표시) */
    avatar: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    joined: { type: 'boolean', defaultValue: true, group: 'content' },
  },

  render: ({ defaultOpen, side, align, sideOffset, alignOffset, openDelay, closeDelay, avatar, joined }) => (
    /* defaultOpen은 처음 렌더링될 때만 적용되므로 key로 다시 생성 */
    <HoverCard
      key={String(defaultOpen)}
      defaultOpen={defaultOpen}
      openDelay={Number(openDelay)}
      closeDelay={Number(closeDelay)}
    >
      <HoverCardTrigger asChild>
        <Button variant="link">@nextjs</Button>
      </HoverCardTrigger>
      <HoverCardContent
        side={side}
        align={align}
        sideOffset={Number(sideOffset)}
        alignOffset={Number(alignOffset)}
        className="w-80"
      >
        <div className="flex justify-between gap-4">
          {avatar && (
            <Avatar>
              <AvatarImage src="https://github.com/vercel.png" />
              <AvatarFallback>VC</AvatarFallback>
            </Avatar>
          )}
          <div className="flex flex-col gap-1">
            <h4 className="text-sm font-semibold">@nextjs</h4>
            <p className="text-sm">React 프레임워크 – @vercel이 만들고 관리합니다.</p>
            {joined && <div className="text-xs text-muted-foreground">2021년 12월 가입</div>}
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),

  code: ({ openDelay, closeDelay, sideOffset, alignOffset, avatar, joined }, formatProps) => {
    /* openDelay / closeDelay는 숫자 prop이므로 직접 출력 (기본값 700 / 300) */
    const delayAttrs = `${openDelay === '700' ? '' : ` openDelay={${openDelay}}`}${closeDelay === '300' ? '' : ` closeDelay={${closeDelay}}`}`;
    /* sideOffset / alignOffset도 숫자 prop이므로 직접 출력 (기본값 4 / 0) */
    const offsetAttrs = `${sideOffset === '4' ? '' : ` sideOffset={${sideOffset}}`}${alignOffset === '0' ? '' : ` alignOffset={${alignOffset}}`}`;

    return [
      ...(avatar ? [`import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';`] : []),
      `import { Button } from '@/components/ui/button';`,
      `import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';`,
      '',
      `<HoverCard${formatProps(['defaultOpen'])}${delayAttrs}>`,
      '  <HoverCardTrigger asChild>',
      '    <Button variant="link">@nextjs</Button>',
      '  </HoverCardTrigger>',
      `  <HoverCardContent${formatProps(['side', 'align'])}${offsetAttrs} className="w-80">`,
      '    <div className="flex justify-between gap-4">',
      ...(avatar
        ? [
            '      <Avatar>',
            '        <AvatarImage src="https://github.com/vercel.png" />',
            '        <AvatarFallback>VC</AvatarFallback>',
            '      </Avatar>',
          ]
        : []),
      '      <div className="flex flex-col gap-1">',
      '        <h4 className="text-sm font-semibold">@nextjs</h4>',
      '        <p className="text-sm">React 프레임워크 – @vercel이 만들고 관리합니다.</p>',
      ...(joined ? ['        <div className="text-xs text-muted-foreground">2021년 12월 가입</div>'] : []),
      '      </div>',
      '    </div>',
      '  </HoverCardContent>',
      '</HoverCard>',
    ].join('\n');
  },
});
