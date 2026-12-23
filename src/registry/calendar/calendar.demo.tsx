import { useState } from 'react';
import type { DateRange } from 'react-day-picker';
import { ko } from 'react-day-picker/locale';
import { definePlayground } from '@/lib/playground';
import { Calendar } from './calendar';

type PreviewProps = {
  mode: 'single' | 'multiple' | 'range';
  captionLayout: 'label' | 'dropdown' | 'dropdown-months' | 'dropdown-years';
  numberOfMonths: number;
  showOutsideDays: boolean;
  fixedWeeks: boolean;
  showWeekNumber: boolean;
  weekStartsOn: string;
  hideWeekdays: boolean;
  hideNavigation: boolean;
  disableNavigation: boolean;
  pagedNavigation: boolean;
  reverseMonths: boolean;
  reverseYears: boolean;
  buttonVariant: 'ghost' | 'outline' | 'secondary' | 'default';
  disableWeekends: boolean;
  required: boolean;
};

/* 선택 상태를 관리하기 위한 미리보기 컴포넌트 (mode마다 값 형태가 다름) */
const CalendarPreview = ({ mode, required, disableWeekends, weekStartsOn, ...props }: PreviewProps) => {
  const [single, setSingle] = useState<Date | undefined>(new Date());
  const [multiple, setMultiple] = useState<Date[] | undefined>([]);
  const [range, setRange] = useState<DateRange | undefined>();

  const common = {
    ...props,
    /* 요일, 월 이름 등은 한국어로 표시 */
    locale: ko,
    disabled: disableWeekends ? { dayOfWeek: [0, 6] } : undefined,
    weekStartsOn: weekStartsOn === 'locale' ? undefined : (Number(weekStartsOn) as 0 | 1 | 2 | 3 | 4 | 5 | 6),
    className: 'rounded-lg border',
  };

  if (mode === 'multiple') {
    return <Calendar mode="multiple" required={required} selected={multiple} onSelect={setMultiple} {...common} />;
  }
  if (mode === 'range') {
    return <Calendar mode="range" required={required} selected={range} onSelect={setRange} {...common} />;
  }
  return <Calendar mode="single" required={required} selected={single} onSelect={setSingle} {...common} />;
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Calendar',
  importPath: '@/components/ui/calendar',
  controls: {
    mode: {
      type: 'select',
      options: ['single', 'multiple', 'range'],
      defaultValue: 'single',
    },
    captionLayout: {
      type: 'select',
      options: ['label', 'dropdown', 'dropdown-months', 'dropdown-years'],
      defaultValue: 'label',
    },
    buttonVariant: {
      type: 'select',
      options: ['ghost', 'outline', 'secondary', 'default'],
      defaultValue: 'ghost',
    },
    numberOfMonths: { type: 'select', options: ['1', '2'], defaultValue: '1' },
    weekStartsOn: {
      type: 'select',
      options: ['locale', '0', '1', '2', '3', '4', '5', '6'],
      defaultValue: 'locale',
    },
    required: {
      type: 'boolean',
      defaultValue: false,
    },
    showOutsideDays: { type: 'boolean', defaultValue: true },
    fixedWeeks: {
      type: 'boolean',
      defaultValue: false,
    },
    showWeekNumber: { type: 'boolean', defaultValue: false },
    hideWeekdays: { type: 'boolean', defaultValue: false },
    hideNavigation: {
      type: 'boolean',
      defaultValue: false,
    },
    disableNavigation: {
      type: 'boolean',
      defaultValue: false,
    },
    pagedNavigation: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.numberOfMonths === '1' },
    },
    reverseMonths: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.numberOfMonths === '1' },
    },
    reverseYears: {
      type: 'boolean',
      defaultValue: false,
      disabled: {
        when: (values) => values.captionLayout !== 'dropdown' && values.captionLayout !== 'dropdown-years',
      },
    },
    disableWeekends: {
      type: 'boolean',
      defaultValue: false,
    },
  },

  render: ({ mode, numberOfMonths, ...props }) => (
    <CalendarPreview key={mode} mode={mode} numberOfMonths={Number(numberOfMonths)} {...props} />
  ),

  code: ({ mode, numberOfMonths, weekStartsOn, disableWeekends }, formatProps) => {
    const state = {
      single: 'const [date, setDate] = useState<Date | undefined>(new Date());',
      multiple: 'const [dates, setDates] = useState<Date[] | undefined>([]);',
      range: 'const [range, setRange] = useState<DateRange | undefined>();',
    }[mode];
    const [value, setter] = {
      single: ['date', 'setDate'],
      multiple: ['dates', 'setDates'],
      range: ['range', 'setRange'],
    }[mode];

    return [
      `import { useState } from 'react';`,
      ...(mode === 'range' ? [`import type { DateRange } from 'react-day-picker';`] : []),
      `import { ko } from 'react-day-picker/locale';`,
      `import { Calendar } from '@/components/ui/calendar';`,
      '',
      'export const CalendarDemo = () => {',
      `  ${state}`,
      '',
      '  return (',
      '    <Calendar',
      `      mode="${mode}"`,
      ...(formatProps(['required']) ? ['      required'] : []),
      `      selected={${value}}`,
      `      onSelect={${setter}}`,
      /* 기본값과 다른 prop만 한 줄씩 표시 */
      ...(
        [
          'captionLayout',
          'showOutsideDays',
          'fixedWeeks',
          'showWeekNumber',
          'hideWeekdays',
          'hideNavigation',
          'disableNavigation',
          'pagedNavigation',
          'reverseMonths',
          'reverseYears',
          'buttonVariant',
        ] as const
      )
        .map((key) => formatProps([key]).trim())
        .filter(Boolean)
        .map((prop) => `      ${prop}`),
      ...(numberOfMonths === '1' ? [] : [`      numberOfMonths={${numberOfMonths}}`]),
      ...(weekStartsOn === 'locale' ? [] : [`      weekStartsOn={${weekStartsOn}}`]),
      '      locale={ko}',
      ...(disableWeekends ? ['      disabled={{ dayOfWeek: [0, 6] }}'] : []),
      '      className="rounded-lg border"',
      '    />',
      '  );',
      '};',
    ].join('\n');
  },
});
