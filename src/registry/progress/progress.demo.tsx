import { definePlayground } from '@/lib/playground';
import { Progress } from './progress';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Progress',
  importPath: '@/components/ui/progress',
  controls: {
    /* 진행률 (0 ~ 100) */
    value: {
      type: 'select',
      options: ['0', '30', '60', '100'],
      defaultValue: '0',
      unit: '%',
    },

    /* label: 진행률 표시 예시 */
    label: {
      type: 'boolean',
      defaultValue: true,
      group: 'label',
    },
  },

  render: ({ value, label }) =>
    label ? (
      <div className="grid w-full max-w-sm gap-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">업로드 진행률</span>
          <span className="text-muted-foreground">{value}%</span>
        </div>
        <Progress value={Number(value)} />
      </div>
    ) : (
      <Progress value={Number(value)} className="max-w-sm" />
    ),

  code: ({ value, label }) =>
    [
      `import { Progress } from '@/components/ui/progress';`,
      '',
      ...(label
        ? [
            '<div className="grid w-full max-w-sm gap-2">',
            '  <div className="flex items-center justify-between text-sm">',
            '    <span className="font-medium">업로드 진행률</span>',
            `    <span className="text-muted-foreground">${value}%</span>`,
            '  </div>',
            `  <Progress value={${value}} />`,
            '</div>',
          ]
        : [`<Progress value={${value}} className="max-w-sm" />`]),
    ].join('\n'),
});
