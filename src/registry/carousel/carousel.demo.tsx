import { definePlayground } from '@/lib/playground';
import { Card, CardContent } from '../card/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './carousel';

const SLIDES = Array.from({ length: 5 }, (_, i) => i + 1);

/* 한 번에 보이는 개수 → CarouselItem basis 클래스 */
const BASIS = { '1': '', '2': 'basis-1/2', '3': 'basis-1/3' };

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Carousel',
  importPath: '@/components/ui/carousel',
  controls: {
    /* 넘기는 방향 (vertical이면 CarouselContent에 높이 지정 필요) */
    orientation: { type: 'select', options: ['horizontal', 'vertical'], defaultValue: 'horizontal' },
    /* 한 번에 보이는 슬라이드 수 (CarouselItem의 basis 클래스로 조절) */
    perView: { type: 'select', options: ['1', '2', '3'], defaultValue: '1' },
    /* 마지막 다음에 처음으로 이어지는 무한 반복 (opts.loop) */
    loop: { type: 'boolean', defaultValue: false },
    /* 슬라이드가 멈추는 위치 기준 (opts.align, 한 번에 여러 개가 보일 때 차이가 보임) */
    align: { type: 'select', options: ['start', 'center', 'end'], defaultValue: 'center' },
    /* 처음 / 끝에서 빈 공간이 생기지 않도록 멈춤 위치 정리 방식 (opts.containScroll, false면 정리하지 않음) */
    containScroll: { type: 'select', options: ['trimSnaps', 'keepSnaps', 'false'], defaultValue: 'trimSnaps' },
    /* 버튼 / 스와이프 한 번에 넘기는 슬라이드 수 (opts.slidesToScroll, auto면 보이는 만큼) */
    slidesToScroll: { type: 'select', options: ['1', '2', 'auto'], defaultValue: '1' },
    /* 처음 표시할 슬라이드 순서 (opts.startIndex, 0부터 시작) */
    startIndex: { type: 'select', options: ['0', '1', '2', '3', '4'], defaultValue: '0' },
    /* 드래그한 힘만큼 자유롭게 미끄러지고 슬라이드 단위로 맞춰 멈추지 않음 (opts.dragFree) */
    dragFree: { type: 'boolean', defaultValue: false },
    /* 오른쪽에서 왼쪽으로 넘김 (opts.direction과 dir 속성을 함께 지정해야 함, horizontal일 때만 적용) */
    dir: { type: 'select', options: ['ltr', 'rtl'], defaultValue: 'ltr' },
    /* 이전 / 다음 버튼(CarouselPrevious / CarouselNext)의 Button variant / size */
    variant: {
      type: 'select',
      options: ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'],
      defaultValue: 'outline',
    },
    size: { type: 'select', options: ['icon-xs', 'icon-sm', 'icon', 'icon-lg'], defaultValue: 'icon-sm' },
  },

  render: ({
    orientation,
    perView,
    loop,
    align,
    containScroll,
    slidesToScroll,
    startIndex,
    dragFree,
    dir,
    variant,
    size,
  }) => {
    const isVertical = orientation === 'vertical';
    const opts = {
      loop,
      align,
      containScroll: containScroll === 'false' ? (false as const) : containScroll,
      slidesToScroll: slidesToScroll === 'auto' ? slidesToScroll : Number(slidesToScroll),
      startIndex: Number(startIndex),
      dragFree,
      direction: dir,
    };

    return (
      <div className={isVertical ? 'py-14' : 'px-14'}>
        {/* 옵션을 바꾸면 처음 상태(startIndex 등)부터 다시 보이도록 key로 다시 생성 */}
        <Carousel
          key={`${orientation}-${JSON.stringify(opts)}`}
          orientation={orientation}
          opts={opts}
          dir={dir === 'rtl' ? dir : undefined}
          className="w-full max-w-xs"
        >
          <CarouselContent className={isVertical ? 'h-72' : undefined}>
            {SLIDES.map((slide) => (
              <CarouselItem key={slide} className={BASIS[perView]}>
                <Card className="h-full">
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-4xl font-semibold">{slide}</span>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious variant={variant} size={size} />
          <CarouselNext variant={variant} size={size} />
        </Carousel>
      </div>
    );
  },

  code: (
    { orientation, perView, loop, align, containScroll, slidesToScroll, startIndex, dragFree, dir },
    formatProps,
  ) => {
    const isVertical = orientation === 'vertical';
    const basis = BASIS[perView];
    /* opts는 embla 기본값과 다른 옵션만 표시 */
    const opts = [
      ...(align === 'center' ? [] : [`align: '${align}'`]),
      ...(containScroll === 'trimSnaps'
        ? []
        : [`containScroll: ${containScroll === 'false' ? 'false' : `'${containScroll}'`}`]),
      ...(slidesToScroll === '1' ? [] : [`slidesToScroll: ${slidesToScroll === 'auto' ? `'auto'` : slidesToScroll}`]),
      ...(startIndex === '0' ? [] : [`startIndex: ${startIndex}`]),
      ...(dragFree ? ['dragFree: true'] : []),
      ...(loop ? ['loop: true'] : []),
      ...(dir === 'rtl' ? [`direction: 'rtl'`] : []),
    ];
    const optsProp = opts.length > 0 ? ` opts={{ ${opts.join(', ')} }}` : '';
    const buttonProps = formatProps(['variant', 'size']);

    return [
      `import { Card, CardContent } from '@/components/ui/card';`,
      `import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';`,
      '',
      /* 이전 / 다음 버튼이 캐러셀 바깥에 위치하므로 넘기는 방향으로 여백 확보 */
      `<div className="${isVertical ? 'py-14' : 'px-14'}">`,
      `  <Carousel${formatProps(['orientation'])}${optsProp}${formatProps(['dir'])} className="w-full max-w-xs">`,
      `    <CarouselContent${isVertical ? ' className="h-72"' : ''}>`,
      '      {Array.from({ length: 5 }).map((_, index) => (',
      `        <CarouselItem key={index}${basis ? ` className="${basis}"` : ''}>`,
      '          <Card className="h-full">',
      '            <CardContent className="flex aspect-square items-center justify-center p-6">',
      '              <span className="text-4xl font-semibold">{index + 1}</span>',
      '            </CardContent>',
      '          </Card>',
      '        </CarouselItem>',
      '      ))}',
      '    </CarouselContent>',
      `    <CarouselPrevious${buttonProps} />`,
      `    <CarouselNext${buttonProps} />`,
      '  </Carousel>',
      '</div>',
    ].join('\n');
  },
});
