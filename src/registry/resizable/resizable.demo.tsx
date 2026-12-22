import { Fragment } from 'react';
import { definePlayground } from '@/lib/playground';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './resizable';

const PANEL_NAMES = ['One', 'Two', 'Three'];

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'ResizablePanelGroup',
  importPath: '@/components/ui/resizable',
  controls: {
    /* 패널 배치 방향 (horizontal: 좌우, vertical: 위아래) */
    orientation: { type: 'select', options: ['horizontal', 'vertical'], defaultValue: 'horizontal' },
    /* 패널 개수 */
    panels: { type: 'select', options: ['2', '3'], defaultValue: '2' },
    /* 크기 조절 비활성화 (ResizablePanelGroup) */
    disabled: { type: 'boolean', defaultValue: false },
    /* 경계선 가운데에 잡기 손잡이 표시 */
    withHandle: { type: 'boolean', defaultValue: true },
    /* 각 패널(ResizablePanel)의 최소 / 최대 크기 (예시에서는 minSize를 항상 지정하므로 Usage에도 항상 표시) */
    minSize: { type: 'select', options: ['0%', '15%', '25%'], defaultValue: '15%' },
    maxSize: { type: 'select', options: ['100%', '75%', '60%'], defaultValue: '100%' },
    /* minSize보다 작게 끌면 collapsedSize 크기로 접힘 */
    collapsible: { type: 'boolean', defaultValue: false },
    /* 접혔을 때의 크기 (collapsible일 때만 적용) */
    collapsedSize: { type: 'select', options: ['0%', '5%', '10%'], defaultValue: '0%' },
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

  code: ({ panels, withHandle, minSize }, formatProps) => {
    const names = PANEL_NAMES.slice(0, Number(panels));
    const size = `${Math.floor(100 / names.length)}%`;
    const panelProps = `defaultSize="${size}" minSize="${minSize}"${formatProps(['maxSize', 'collapsible', 'collapsedSize'])}`;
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
