import { MonitorIcon, SmartphoneIcon } from 'lucide-react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from 'recharts';
import { definePlayground } from '@/lib/playground';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from './chart';

const DATA = [
  { month: '1월', desktop: 186, mobile: 80 },
  { month: '2월', desktop: 305, mobile: 200 },
  { month: '3월', desktop: 237, mobile: 120 },
  { month: '4월', desktop: 73, mobile: 190 },
  { month: '5월', desktop: 209, mobile: 130 },
  { month: '6월', desktop: 214, mobile: 140 },
];

/* 데이터 키별 표시 이름과 색상 (색상은 테마의 --chart-N 변수 사용) */
const CONFIG = {
  desktop: { label: '데스크톱', color: 'var(--chart-1)' },
  mobile: { label: '모바일', color: 'var(--chart-2)' },
} satisfies ChartConfig;

/* 범례 / 툴팁에서 색상 표시 대신 보여줄 아이콘까지 지정한 설정 */
const ICON_CONFIG = {
  desktop: { ...CONFIG.desktop, icon: MonitorIcon },
  mobile: { ...CONFIG.mobile, icon: SmartphoneIcon },
} satisfies ChartConfig;

const KEYS = ['desktop', 'mobile'] as const;

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'ChartContainer',
  importPath: '@/components/ui/chart',
  controls: {
    /* chart: recharts로 구성하는 차트 예시 */
    type: {
      type: 'select',
      options: ['bar', 'line', 'area'],
      defaultValue: 'bar',
      group: 'chart',
    },
    curve: {
      type: 'select',
      options: ['natural', 'linear', 'monotone', 'step'],
      defaultValue: 'linear',
      group: 'chart',
      disabled: { when: (values) => values.type === 'bar' },
    },
    grid: {
      type: 'boolean',
      defaultValue: true,
      group: 'chart',
    },
    /* config의 icon (범례 / 툴팁에서 색상 표시 대신 아이콘을 보여줌) */
    icon: {
      type: 'boolean',
      defaultValue: false,
      group: 'chart',
      disabled: { when: (values) => values.tooltip !== true && values.legend !== true },
    },
    /* tooltip: 마우스를 올리면 값을 보여주는 툴팁 (ChartTooltip + ChartTooltipContent) 표시 여부와 그 props */
    tooltip: {
      type: 'boolean',
      defaultValue: true,
      group: 'tooltip',
    },
    indicator: {
      type: 'select',
      options: ['dot', 'line', 'dashed'],
      defaultValue: 'dot',
      group: 'tooltip',
      disabled: {
        /* config에 icon이 있으면 색상 표시 대신 아이콘이 나오므로 의미가 없음 */
        when: (values) => values.tooltip !== true || values.hideIndicator === true || values.icon === true,
      },
    },
    cursor: {
      type: 'boolean',
      defaultValue: true,
      group: 'tooltip',
      disabled: { when: (values) => values.tooltip !== true },
    },
    hideLabel: {
      type: 'boolean',
      defaultValue: false,
      group: 'tooltip',
      disabled: { when: (values) => values.tooltip !== true },
    },
    hideIndicator: {
      type: 'boolean',
      defaultValue: false,
      group: 'tooltip',
      disabled: { when: (values) => values.tooltip !== true || values.icon === true },
    },
    /* legend: 차트 아래 / 위 범례 (ChartLegend + ChartLegendContent) 표시 여부와 그 props */
    legend: {
      type: 'boolean',
      defaultValue: true,
      group: 'legend',
    },
    legendAlign: {
      type: 'select',
      options: ['bottom', 'top'],
      defaultValue: 'bottom',
      group: 'legend',
      disabled: { when: (values) => values.legend !== true },
    },
    hideIcon: {
      type: 'boolean',
      defaultValue: false,
      group: 'legend',
      disabled: { when: (values) => values.legend !== true || values.icon !== true },
    },
  },

  render: ({
    type,
    curve,
    grid,
    icon,
    tooltip,
    legend,
    cursor,
    indicator,
    hideLabel,
    hideIndicator,
    legendAlign,
    hideIcon,
  }) => {
    /* 차트 종류와 상관없이 공통으로 들어가는 가로 격자선 / 축 / 툴팁(마우스를 올리면 값 표시) / 범례 */
    const common = (
      <>
        {grid && <CartesianGrid vertical={false} />}
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={10} />
        {tooltip && (
          <ChartTooltip
            cursor={cursor}
            content={<ChartTooltipContent indicator={indicator} hideLabel={hideLabel} hideIndicator={hideIndicator} />}
          />
        )}
        {legend && <ChartLegend verticalAlign={legendAlign} content={<ChartLegendContent hideIcon={hideIcon} />} />}
      </>
    );

    return (
      <ChartContainer config={icon ? ICON_CONFIG : CONFIG} className="min-h-50 w-full max-w-lg">
        {type === 'line' ? (
          <LineChart accessibilityLayer data={DATA}>
            {common}
            {KEYS.map((key) => (
              <Line key={key} dataKey={key} type={curve} stroke={`var(--color-${key})`} strokeWidth={2} dot={false} />
            ))}
          </LineChart>
        ) : type === 'area' ? (
          <AreaChart accessibilityLayer data={DATA}>
            {common}
            {KEYS.map((key) => (
              <Area
                key={key}
                dataKey={key}
                type={curve}
                fill={`var(--color-${key})`}
                fillOpacity={0.4}
                stroke={`var(--color-${key})`}
                stackId="a"
              />
            ))}
          </AreaChart>
        ) : (
          <BarChart accessibilityLayer data={DATA}>
            {common}
            {KEYS.map((key) => (
              <Bar key={key} dataKey={key} fill={`var(--color-${key})`} radius={4} />
            ))}
          </BarChart>
        )}
      </ChartContainer>
    );
  },

  code: ({ type, curve, grid, icon, tooltip, legend, cursor, legendAlign }, formatProps) => {
    const chartName = { bar: 'BarChart', line: 'LineChart', area: 'AreaChart' }[type];
    const seriesName = { bar: 'Bar', line: 'Line', area: 'Area' }[type];
    const series = KEYS.map(
      (key) =>
        ({
          bar: `    <Bar dataKey="${key}" fill="var(--color-${key})" radius={4} />`,
          line: `    <Line dataKey="${key}" type="${curve}" stroke="var(--color-${key})" strokeWidth={2} dot={false} />`,
          area: `    <Area dataKey="${key}" type="${curve}" fill="var(--color-${key})" fillOpacity={0.4} stroke="var(--color-${key})" stackId="a" />`,
        })[type],
    );
    const rechartsImports = [seriesName, chartName, ...(grid ? ['CartesianGrid'] : []), 'XAxis'];
    const chartImports = [
      'type ChartConfig',
      'ChartContainer',
      ...(legend ? ['ChartLegend', 'ChartLegendContent'] : []),
      ...(tooltip ? ['ChartTooltip', 'ChartTooltipContent'] : []),
    ];

    /* 아이콘은 범례나 툴팁이 있어야 보임 */
    const hasIcon = icon && (tooltip || legend);

    return [
      ...(hasIcon ? [`import { MonitorIcon, SmartphoneIcon } from 'lucide-react';`] : []),
      `import { ${rechartsImports.join(', ')} } from 'recharts';`,
      `import { ${chartImports.join(', ')} } from '@/components/ui/chart';`,
      '',
      'const chartData = [',
      ...DATA.map((row) => `  { month: '${row.month}', desktop: ${row.desktop}, mobile: ${row.mobile} },`),
      '];',
      '',
      'const chartConfig = {',
      `  desktop: { label: '데스크톱', color: 'var(--chart-1)'${hasIcon ? ', icon: MonitorIcon' : ''} },`,
      `  mobile: { label: '모바일', color: 'var(--chart-2)'${hasIcon ? ', icon: SmartphoneIcon' : ''} },`,
      '} satisfies ChartConfig;',
      '',
      '<ChartContainer config={chartConfig} className="min-h-50 w-full max-w-lg">',
      `  <${chartName} accessibilityLayer data={chartData}>`,
      ...(grid ? ['    <CartesianGrid vertical={false} />'] : []),
      '    <XAxis',
      '      dataKey="month"',
      '      tickLine={false}',
      '      axisLine={false}',
      '      tickMargin={10}',
      '    />',
      ...(tooltip
        ? [
            `    <ChartTooltip${cursor ? '' : ' cursor={false}'} content={<ChartTooltipContent${formatProps(['indicator', 'hideLabel', 'hideIndicator'])} />} />`,
          ]
        : []),
      ...(legend
        ? [
            `    <ChartLegend${legendAlign === 'top' ? ' verticalAlign="top"' : ''} content={<ChartLegendContent${formatProps(['hideIcon'])} />} />`,
          ]
        : []),
      ...series,
      `  </${chartName}>`,
      '</ChartContainer>',
    ].join('\n');
  },
});
