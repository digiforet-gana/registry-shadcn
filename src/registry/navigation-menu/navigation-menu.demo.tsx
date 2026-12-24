import type { MouseEvent } from 'react';
import { definePlayground } from '@/lib/playground';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from './navigation-menu';

const GETTING_STARTED = [
  { title: '소개', description: 'Radix UI와 Tailwind CSS로 만든 재사용 가능한 컴포넌트입니다.' },
  { title: '설치', description: '의존성을 설치하고 앱 구조를 잡는 방법을 안내합니다.' },
  { title: '타이포그래피', description: '제목, 문단, 목록 등의 스타일입니다.' },
];

const COMPONENTS = [
  { title: 'Alert Dialog', description: '중요한 내용을 알리기 위해 사용자의 작업을 멈추게 하는 모달 대화상자입니다.' },
  { title: 'Hover Card', description: '링크 너머의 콘텐츠를 미리 볼 수 있게 합니다.' },
  { title: 'Progress', description: '작업이 얼마나 진행되었는지 표시합니다.' },
  { title: 'Tooltip', description: '요소에 마우스를 올리면 관련 정보를 보여주는 팝업입니다.' },
];

/* 데모에서는 링크 이동 방지 */
const preventNavigation = (event: MouseEvent) => event.preventDefault();

/* 제목 + 설명으로 구성된 메뉴 링크 */
const ListItem = ({ title, description }: { title: string; description: string }) => (
  <li>
    <NavigationMenuLink asChild>
      <a href="#" onClick={preventNavigation} className="flex-col items-start gap-1">
        <div className="text-sm leading-none font-medium">{title}</div>
        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">{description}</p>
      </a>
    </NavigationMenuLink>
  </li>
);

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'NavigationMenu',
  importPath: '@/components/ui/navigation-menu',
  controls: {
    delayDuration: {
      type: 'select',
      options: ['0', '200', '500'],
      defaultValue: '200',
      unit: 'ms',
    },
    skipDelayDuration: {
      type: 'select',
      options: ['0', '300', '1000'],
      defaultValue: '300',
      unit: 'ms',
    },
    viewport: {
      type: 'boolean',
      defaultValue: true,
    },
    active: {
      type: 'boolean',
      defaultValue: false,
    },
    /* 컴포넌트 메뉴만 비활성화 (NavigationMenuTrigger의 disabled) */
    disabled: {
      type: 'boolean',
      defaultValue: false,
    },

    /* indicator: 열린 메뉴의 트리거 아래에 표시하는 화살표 (NavigationMenuIndicator) */
    indicator: {
      type: 'boolean',
      defaultValue: false,
      group: 'indicator',
      /* viewport를 끄면 메뉴 내용이 항목 기준으로 배치되어 화살표 위치가 맞지 않음 */
      disabled: { when: (values) => values.viewport !== true },
    },
  },

  /* viewport는 처음 마운트할 때만 반영되므로 값이 바뀌면 다시 마운트 */
  render: ({ viewport, delayDuration, skipDelayDuration, active, disabled, indicator }) => (
    <div className="flex h-80 items-start justify-center">
      <NavigationMenu
        key={String(viewport)}
        viewport={viewport}
        delayDuration={Number(delayDuration)}
        skipDelayDuration={Number(skipDelayDuration)}
      >
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>시작하기</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-72 gap-1">
                {GETTING_STARTED.map((item) => (
                  <ListItem key={item.title} {...item} />
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger disabled={disabled}>컴포넌트</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-96 gap-1 md:w-lg md:grid-cols-2">
                {COMPONENTS.map((item) => (
                  <ListItem key={item.title} {...item} />
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild active={active} className={navigationMenuTriggerStyle()}>
              <a href="#" onClick={preventNavigation}>
                문서
              </a>
            </NavigationMenuLink>
          </NavigationMenuItem>
          {viewport && indicator && <NavigationMenuIndicator />}
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  ),

  code: ({ viewport, delayDuration, skipDelayDuration, active, disabled, indicator }, formatProps) => {
    const hasIndicator = viewport && indicator;
    /* delayDuration / skipDelayDuration은 숫자이므로 중괄호로 표시 (기본값 200 / 300) */
    const delayAttrs = `${delayDuration === '200' ? '' : ` delayDuration={${delayDuration}}`}${skipDelayDuration === '300' ? '' : ` skipDelayDuration={${skipDelayDuration}}`}`;

    return [
      'import {',
      '  NavigationMenu,',
      '  NavigationMenuContent,',
      ...(hasIndicator ? ['  NavigationMenuIndicator,'] : []),
      '  NavigationMenuItem,',
      '  NavigationMenuLink,',
      '  NavigationMenuList,',
      '  NavigationMenuTrigger,',
      '  navigationMenuTriggerStyle,',
      `} from '@/components/ui/navigation-menu';`,
      '',
      'const gettingStarted = [',
      ...GETTING_STARTED.map((item) => `  { title: '${item.title}', description: '${item.description}' },`),
      '];',
      '',
      'const components = [',
      ...COMPONENTS.map((item) => `  { title: '${item.title}', description: '${item.description}' },`),
      '];',
      '',
      '/* 제목 + 설명으로 구성된 메뉴 링크 */',
      'const ListItem = ({ title, description }: { title: string; description: string }) => (',
      '  <li>',
      '    <NavigationMenuLink asChild>',
      '      <a href="#" className="flex-col items-start gap-1">',
      '        <div className="text-sm leading-none font-medium">{title}</div>',
      '        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">{description}</p>',
      '      </a>',
      '    </NavigationMenuLink>',
      '  </li>',
      ');',
      '',
      '/* 하위 메뉴가 열릴 공간 확보 */',
      '<div className="flex h-80 items-start justify-center">',
      `  <NavigationMenu${formatProps(['viewport'])}${delayAttrs}>`,
      '    <NavigationMenuList>',
      '      <NavigationMenuItem>',
      '        <NavigationMenuTrigger>시작하기</NavigationMenuTrigger>',
      '        <NavigationMenuContent>',
      '          <ul className="grid w-72 gap-1">',
      '            {gettingStarted.map((item) => (',
      '              <ListItem key={item.title} {...item} />',
      '            ))}',
      '          </ul>',
      '        </NavigationMenuContent>',
      '      </NavigationMenuItem>',
      '      <NavigationMenuItem>',
      `        <NavigationMenuTrigger${disabled ? ' disabled' : ''}>컴포넌트</NavigationMenuTrigger>`,
      '        <NavigationMenuContent>',
      '          <ul className="grid w-96 gap-1 md:w-lg md:grid-cols-2">',
      '            {components.map((item) => (',
      '              <ListItem key={item.title} {...item} />',
      '            ))}',
      '          </ul>',
      '        </NavigationMenuContent>',
      '      </NavigationMenuItem>',
      '      <NavigationMenuItem>',
      `        <NavigationMenuLink asChild${active ? ' active' : ''} className={navigationMenuTriggerStyle()}>`,
      '          <a href="#">문서</a>',
      '        </NavigationMenuLink>',
      '      </NavigationMenuItem>',
      ...(hasIndicator ? ['      <NavigationMenuIndicator />'] : []),
      '    </NavigationMenuList>',
      '  </NavigationMenu>',
      '</div>',
    ].join('\n');
  },
});
