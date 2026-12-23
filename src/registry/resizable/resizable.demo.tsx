import { Fragment } from 'react';
import { definePlayground } from '@/lib/playground';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './resizable';

const PANEL_NAMES = ['하나', '둘', '셋'];

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'ResizablePanelGroup',
  importPath: '@/components/ui/resizable',
  controls: {
    orientation: {
      type: 'select',
      options: ['horizontal', 'vertical'],
      defaultValue: 'horizontal',
    },
    minSize: {
      type: 'select',
      options: ['0%', '15%', '25%'],
      defaultValue: '0%',
    },
    maxSize: {
      type: 'select',
      options: ['100%', '75%', '60%'],
      defaultValue: '100%',
    },
    collapsible: {
      type: 'boolean',
      defaultValue: false,
    },
    collapsedSize: {
      type: 'select',
      options: ['0%', '5%', '10%'],
      defaultValue: '0%',
      disabled: { when: (values) => values.collapsible !== true },
    },
    withHandle: {
      type: 'boolean',
      defaultValue: false,
    },
    disabled: {
      type: 'boolean',
      defaultValue: false,
    },

    /* panels: 예시로 나누는 패널 구성 */
    panels: {
      type: 'select',
      options: ['2', '3'],
      defaultValue: '2',
      group: 'panels',
    },
  },

  render: ({ orientation, panels, disabled, withHandle, minSize, maxSize, collapsible, collapsedSize }) => {
    const names = PANEL_NAMES.slice(0, Number(panels));
    /* 크기는 문자열로 전달해야 퍼센트로 해석됨 (숫자는 픽셀) */
    const size = `${Math.floor(100 / names.length)}%`;

    return (
      <ResizablePanelGroup
        /* 패널 구성이 바뀌면 크기를 처음부터 다시 계산하도록 다시 생성 */
        key={`${orientation}-${panels}-${minSize}-${maxSize}-${collapsible}-${collapsedSize}`}
        orientation={orientation}
        disabled={disabled}
        className="h-50 max-w-md rounded-lg border"
      >
        {names.map((name, index) => (
          <Fragment key={name}>
            {index > 0 && <ResizableHandle withHandle={withHandle} />}
            <ResizablePanel
              defaultSize={size}
              minSize={minSize}
              maxSize={maxSize}
              collapsible={collapsible}
              collapsedSize={collapsedSize}
            >
              <div className="flex h-full items-center justify-center p-6">
                <span className="font-semibold">{name}</span>
              </div>
            </ResizablePanel>
          </Fragment>
        ))}
      </ResizablePanelGroup>
    );
  },

  code: ({ panels, withHandle, collapsible }, formatProps) => {
    const names = PANEL_NAMES.slice(0, Number(panels));
    const size = `${Math.floor(100 / names.length)}%`;
    const panelProps = `defaultSize="${size}"${formatProps(['minSize', 'maxSize', 'collapsible'])}${collapsible ? formatProps(['collapsedSize']) : ''}`;
    const items = names.flatMap((name, index) => [
      ...(index > 0 ? [`  <ResizableHandle${withHandle ? ' withHandle' : ''} />`] : []),
      `  <ResizablePanel ${panelProps}>`,
      '    <div className="flex h-full items-center justify-center p-6">',
      `      <span className="font-semibold">${name}</span>`,
      '    </div>',
      '  </ResizablePanel>',
    ]);

    return [
      `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';`,
      '',
      `<ResizablePanelGroup${formatProps(['orientation', 'disabled'])} className="h-50 max-w-md rounded-lg border">`,
      ...items,
      '</ResizablePanelGroup>',
    ].join('\n');
  },
});
