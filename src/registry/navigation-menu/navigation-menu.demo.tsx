import type { MouseEvent } from 'react';
import { definePlayground } from '@/lib/playground';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from './navigation-menu';

const GETTING_STARTED = [
  { title: 'Introduction', description: 'Re-usable components built using Radix UI and Tailwind CSS.' },
  { title: 'Installation', description: 'How to install dependencies and structure your app.' },
  { title: 'Typography', description: 'Styles for headings, paragraphs, lists...etc' },
];

const COMPONENTS = [
  { title: 'Alert Dialog', description: 'A modal dialog that interrupts the user with important content.' },
  { title: 'Hover Card', description: 'For sighted users to preview content available behind a link.' },
  { title: 'Progress', description: 'Displays an indicator showing the completion progress of a task.' },
  { title: 'Tooltip', description: 'A popup that displays information related to an element on hover.' },
];

/* 처음부터 열어 둘 하위 메뉴를 지정할 때 각 NavigationMenuItem에 붙이는 value */
const MENUS = ['getting-started', 'components'] as const;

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
    /*
     * true: 하위 메뉴가 메뉴바 아래 공용 영역(viewport)에 열리고, 메뉴를 옮겨 다니면 크기가 자연스럽게 바뀜
     * false: 하위 메뉴가 각 트리거 바로 아래에 따로 열림
     */
    viewport: { type: 'boolean', defaultValue: true },
    /* 처음부터 열려 있을 하위 메뉴 (NavigationMenu의 defaultValue, 각 NavigationMenuItem에 같은 value 지정 필요) */
    defaultValue: { type: 'select', options: ['none', ...MENUS], defaultValue: 'none' },
    /* 메뉴 방향 (키보드 이동 방향과 data-orientation이 바뀜, 레이아웃은 그대로) */
    orientation: { type: 'select', options: ['horizontal', 'vertical'], defaultValue: 'horizontal' },
    /* 텍스트 방향 (rtl이면 키보드 좌우 이동 / 하위 메뉴 전환 애니메이션 방향이 반대) */
    dir: { type: 'select', options: ['ltr', 'rtl'], defaultValue: 'ltr' },
    /* 마우스를 올린 뒤 하위 메뉴가 열리기까지 대기 시간 (ms) */
    delayDuration: { type: 'select', options: ['0', '200', '500'], defaultValue: '200' },
    /* 메뉴에서 벗어난 뒤 이 시간 안에 다른 트리거로 옮기면 대기 없이 바로 열림 (ms) */
    skipDelayDuration: { type: 'select', options: ['0', '300', '1000'], defaultValue: '300' },
    /* Docs 링크(NavigationMenuLink)를 현재 페이지로 표시 */
    active: { type: 'boolean', defaultValue: false },
    /* Components 트리거(NavigationMenuTrigger) 비활성화 */
    disabled: { type: 'boolean', defaultValue: false },
  },

  /* viewport / defaultValue는 처음 마운트할 때만 반영되므로 값이 바뀌면 다시 마운트 */
  render: ({ viewport, defaultValue, orientation, dir, delayDuration, skipDelayDuration, active, disabled }) => (
    <div className="flex h-80 items-start justify-center">
      <NavigationMenu
        key={`${viewport}-${defaultValue}`}
        viewport={viewport}
        defaultValue={defaultValue === 'none' ? undefined : defaultValue}
        orientation={orientation}
        dir={dir}
        delayDuration={Number(delayDuration)}
        skipDelayDuration={Number(skipDelayDuration)}
      >
        <NavigationMenuList>
          <NavigationMenuItem value={defaultValue === 'none' ? undefined : 'getting-started'}>
            <NavigationMenuTrigger>Getting Started</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-72 gap-1">
                {GETTING_STARTED.map((item) => (
                  <ListItem key={item.title} {...item} />
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem value={defaultValue === 'none' ? undefined : 'components'}>
            <NavigationMenuTrigger disabled={disabled}>Components</NavigationMenuTrigger>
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
                Docs
              </a>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  ),

  code: ({ defaultValue, delayDuration, skipDelayDuration, active, disabled }, formatProps) => {
    /* delayDuration / skipDelayDuration은 숫자이므로 중괄호로 표시 (기본값 200 / 300) */
    const delayAttrs = `${delayDuration === '200' ? '' : ` delayDuration={${delayDuration}}`}${skipDelayDuration === '300' ? '' : ` skipDelayDuration={${skipDelayDuration}}`}`;
    /* defaultValue를 지정한 경우에만 각 메뉴에 value를 붙임 */
    const item = (value: (typeof MENUS)[number]) =>
      `        <NavigationMenuItem${defaultValue === 'none' ? '' : ` value="${value}"`}>`;

    return [
      'import {',
      '  NavigationMenu,',
      '  NavigationMenuContent,',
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
      'export const NavigationMenuDemo = () => (',
      '  /* 하위 메뉴가 열릴 공간 확보 */',
      '  <div className="flex h-80 items-start justify-center">',
      `    <NavigationMenu${formatProps(['viewport', 'defaultValue', 'orientation', 'dir'])}${delayAttrs}>`,
      '      <NavigationMenuList>',
      item('getting-started'),
      '          <NavigationMenuTrigger>Getting Started</NavigationMenuTrigger>',
      '          <NavigationMenuContent>',
      '            <ul className="grid w-72 gap-1">',
      '              {gettingStarted.map((item) => (',
      '                <ListItem key={item.title} {...item} />',
      '              ))}',
      '            </ul>',
      '          </NavigationMenuContent>',
      '        </NavigationMenuItem>',
      item('components'),
      `          <NavigationMenuTrigger${disabled ? ' disabled' : ''}>Components</NavigationMenuTrigger>`,
      '          <NavigationMenuContent>',
      '            <ul className="grid w-96 gap-1 md:w-lg md:grid-cols-2">',
      '              {components.map((item) => (',
      '                <ListItem key={item.title} {...item} />',
      '              ))}',
      '            </ul>',
      '          </NavigationMenuContent>',
      '        </NavigationMenuItem>',
      '        <NavigationMenuItem>',
      `          <NavigationMenuLink asChild${active ? ' active' : ''} className={navigationMenuTriggerStyle()}>`,
      '            <a href="#">Docs</a>',
      '          </NavigationMenuLink>',
      '        </NavigationMenuItem>',
      '      </NavigationMenuList>',
      '    </NavigationMenu>',
      '  </div>',
      ');',
    ].join('\n');
  },
});
