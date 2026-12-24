import { useState } from 'react';
import type { DateRange } from 'react-day-picker';
import { ko } from 'react-day-picker/locale';
import { definePlayground } from '@/lib/playground';
import { Calendar } from './calendar';

/* 이동할 수 있는 달 범위 예시 (startMonth: 이번 달부터, endMonth: 3개월 뒤까지) */
const TODAY = new Date();
const START_MONTH = new Date(TODAY.getFullYear(), TODAY.getMonth());
const END_MONTH = new Date(TODAY.getFullYear(), TODAY.getMonth() + 3);
const toMonthCode = (date: Date) => `new Date(${date.getFullYear()}, ${date.getMonth()})`;

/* 달력 아래 안내 문구 */
const FOOTER = '날짜를 선택하세요';
const FOOTER_CLASS = 'pt-2 text-center text-sm text-muted-foreground';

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
  buttonVariant: 'ghost' | 'outline' | 'secondary' | 'default' | 'destructive' | 'link';
  ISOWeek: boolean;
  startMonth: boolean;
  endMonth: boolean;
  disableWeekends: boolean;
  hideWeekends: boolean;
  required: boolean;
  min?: number;
  max?: number;
  excludeDisabled: boolean;
  resetOnSelect: boolean;
  footer: boolean;
};

/* 선택 상태를 관리하기 위한 미리보기 컴포넌트 (mode마다 값 형태가 다름) */
const CalendarPreview = ({
  mode,
  required,
  min,
  max,
  excludeDisabled,
  resetOnSelect,
  startMonth,
  endMonth,
  disableWeekends,
  hideWeekends,
  weekStartsOn,
  footer,
  ...props
}: PreviewProps) => {
  const [single, setSingle] = useState<Date | undefined>(new Date());
  const [multiple, setMultiple] = useState<Date[] | undefined>([]);
  const [range, setRange] = useState<DateRange | undefined>();

  const common = {
    ...props,
    /* 요일, 월 이름 등은 한국어로 표시 */
    locale: ko,
    startMonth: startMonth ? START_MONTH : undefined,
    endMonth: endMonth ? END_MONTH : undefined,
    disabled: disableWeekends ? { dayOfWeek: [0, 6] } : undefined,
    hidden: hideWeekends ? { dayOfWeek: [0, 6] } : undefined,
    footer: footer ? <p className={FOOTER_CLASS}>{FOOTER}</p> : undefined,
    weekStartsOn: weekStartsOn === 'locale' ? undefined : (Number(weekStartsOn) as 0 | 1 | 2 | 3 | 4 | 5 | 6),
    className: 'rounded-lg border',
  };

  if (mode === 'multiple') {
    return (
      <Calendar
        mode="multiple"
        required={required}
        min={min}
        max={max}
        selected={multiple}
        onSelect={setMultiple}
        {...common}
      />
    );
  }
  if (mode === 'range') {
    return (
      <Calendar
        mode="range"
        required={required}
        min={min}
        max={max}
        excludeDisabled={excludeDisabled}
        resetOnSelect={resetOnSelect}
        selected={range}
        onSelect={setRange}
        {...common}
      />
    );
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
      options: ['ghost', 'outline', 'secondary', 'default', 'destructive', 'link'],
      defaultValue: 'ghost',
    },
    numberOfMonths: { type: 'select', options: ['1', '2'], defaultValue: '1' },
    weekStartsOn: {
      type: 'select',
      options: ['locale', '0', '1', '2', '3', '4', '5', '6'],
      defaultValue: 'locale',
      disabled: { when: (values) => values.ISOWeek === true },
    },
    min: {
      type: 'select',
      options: ['none', '2', '3'],
      defaultValue: 'none',
      unit: '일',
      disabled: { when: (values) => values.mode === 'single' },
    },
    max: {
      type: 'select',
      options: ['none', '3', '5', '7'],
      defaultValue: 'none',
      unit: '일',
      disabled: { when: (values) => values.mode === 'single' },
    },
    required: {
      type: 'boolean',
      defaultValue: false,
    },
    excludeDisabled: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.mode !== 'range' || values.disableWeekends !== true },
    },
    resetOnSelect: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.mode !== 'range' },
    },
    showOutsideDays: { type: 'boolean', defaultValue: true },
    fixedWeeks: {
      type: 'boolean',
      defaultValue: false,
    },
    showWeekNumber: { type: 'boolean', defaultValue: false },
    ISOWeek: { type: 'boolean', defaultValue: false },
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
    startMonth: {
      type: 'boolean',
      defaultValue: false,
    },
    endMonth: {
      type: 'boolean',
      defaultValue: false,
    },
    disableWeekends: {
      type: 'boolean',
      defaultValue: false,
    },
    hideWeekends: {
      type: 'boolean',
      defaultValue: false,
    },

    /* footer: 달력 아래 안내 문구 예시 */
    footer: {
      type: 'boolean',
      defaultValue: false,
      group: 'footer',
    },
  },

  render: ({ mode, numberOfMonths, min, max, ...props }) => (
    <CalendarPreview
      key={mode}
      mode={mode}
      numberOfMonths={Number(numberOfMonths)}
      min={min === 'none' ? undefined : Number(min)}
      max={max === 'none' ? undefined : Number(max)}
      {...props}
    />
  ),

  code: (
    {
      mode,
      numberOfMonths,
      weekStartsOn,
      min,
      max,
      ISOWeek,
      startMonth,
      endMonth,
      disableWeekends,
      hideWeekends,
      footer,
    },
    formatProps,
  ) => {
    const isRange = mode === 'range';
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
      /* min / max는 multiple, range에서만, excludeDisabled / resetOnSelect는 range에서만 사용 */
      ...(mode !== 'single' && min !== 'none' ? [`      min={${min}}`] : []),
      ...(mode !== 'single' && max !== 'none' ? [`      max={${max}}`] : []),
      ...(isRange && disableWeekends && formatProps(['excludeDisabled']) ? ['      excludeDisabled'] : []),
      ...(isRange && formatProps(['resetOnSelect']) ? ['      resetOnSelect'] : []),
      `      selected={${value}}`,
      `      onSelect={${setter}}`,
      /* 기본값과 다른 prop만 한 줄씩 표시 */
      ...(
        [
          'captionLayout',
          'showOutsideDays',
          'fixedWeeks',
          'showWeekNumber',
          'ISOWeek',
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
      ...(weekStartsOn === 'locale' || ISOWeek ? [] : [`      weekStartsOn={${weekStartsOn}}`]),
      '      locale={ko}',
      ...(startMonth ? [`      startMonth={${toMonthCode(START_MONTH)}}`] : []),
      ...(endMonth ? [`      endMonth={${toMonthCode(END_MONTH)}}`] : []),
      ...(disableWeekends ? ['      disabled={{ dayOfWeek: [0, 6] }}'] : []),
      ...(hideWeekends ? ['      hidden={{ dayOfWeek: [0, 6] }}'] : []),
      ...(footer ? [`      footer={<p className="${FOOTER_CLASS}">${FOOTER}</p>}`] : []),
      '      className="rounded-lg border"',
      '    />',
      '  );',
      '};',
    ].join('\n');
  },
});
