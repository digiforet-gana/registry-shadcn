import { useState } from 'react';
import type { DateRange } from 'react-day-picker';
import { enUS, ko } from 'react-day-picker/locale';
import { definePlayground } from '@/lib/playground';
import { Calendar } from './calendar';

const LOCALES = { en: enUS, ko };

type PreviewProps = {
  mode: 'single' | 'multiple' | 'range';
  required: boolean;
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
  locale: keyof typeof LOCALES;
  buttonVariant: 'ghost' | 'outline' | 'secondary' | 'default';
  disableWeekends: boolean;
  dir: 'ltr' | 'rtl';
};

/* 선택 상태를 관리하기 위한 미리보기 컴포넌트 (mode마다 값 형태가 다름) */
const CalendarPreview = ({ mode, required, disableWeekends, weekStartsOn, dir, ...props }: PreviewProps) => {
  const [single, setSingle] = useState<Date | undefined>(new Date());
  const [multiple, setMultiple] = useState<Date[] | undefined>([]);
  const [range, setRange] = useState<DateRange | undefined>();

  const common = {
    ...props,
    locale: LOCALES[props.locale],
    disabled: disableWeekends ? { dayOfWeek: [0, 6] } : undefined,
    weekStartsOn: weekStartsOn === 'locale' ? undefined : (Number(weekStartsOn) as 0 | 1 | 2 | 3 | 4 | 5 | 6),
    /* ltr은 기본 방향이므로 rtl일 때만 지정 (Usage 코드와 동일하게) */
    dir: dir === 'rtl' ? dir : undefined,
    className: 'rounded-lg border',
  };
  /* required 여부에 따라 mode별 props 타입(선택 값 필수 여부)이 달라지므로 리터럴 타입으로 전달 */
  const requiredProps = required ? ({ required: true } as const) : ({ required: false } as const);

  if (mode === 'multiple') {
    return <Calendar mode="multiple" {...requiredProps} selected={multiple} onSelect={setMultiple} {...common} />;
  }
  if (mode === 'range') {
    return <Calendar mode="range" {...requiredProps} selected={range} onSelect={setRange} {...common} />;
  }
  return <Calendar mode="single" {...requiredProps} selected={single} onSelect={setSingle} {...common} />;
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Calendar',
  importPath: '@/components/ui/calendar',
  controls: {
    /* single: 날짜 하나, multiple: 여러 날짜, range: 기간(시작 ~ 종료) */
    mode: { type: 'select', options: ['single', 'multiple', 'range'], defaultValue: 'single' },
    /* 선택한 날짜를 다시 눌러도 선택 해제되지 않음 (항상 값이 선택되어 있어야 하는 경우) */
    required: { type: 'boolean', defaultValue: false },
    /* 상단 연 / 월 표시 방식 (dropdown이면 선택 상자로 바로 이동) */
    captionLayout: {
      type: 'select',
      options: ['label', 'dropdown', 'dropdown-months', 'dropdown-years'],
      defaultValue: 'label',
    },
    /* 한 번에 표시할 달 수 */
    numberOfMonths: { type: 'select', options: ['1', '2'], defaultValue: '1' },
    /* 앞뒤 달의 날짜를 흐리게 표시 */
    showOutsideDays: { type: 'boolean', defaultValue: true },
    /* 달마다 5주 / 6주로 바뀌지 않고 항상 6주 표시 (달을 넘겨도 높이 고정) */
    fixedWeeks: { type: 'boolean', defaultValue: false },
    /* 왼쪽에 주차 번호 표시 */
    showWeekNumber: { type: 'boolean', defaultValue: false },
    /* 한 주의 시작 요일 (0: 일요일 ~ 6: 토요일, locale이면 언어 설정을 따름) */
    weekStartsOn: { type: 'select', options: ['locale', '0', '1', '2', '3', '4', '5', '6'], defaultValue: 'locale' },
    /* 요일 헤더 행 숨김 */
    hideWeekdays: { type: 'boolean', defaultValue: false },
    /* 이전 / 다음 달 이동 버튼 숨김 (dropdown 선택 상자로는 이동 가능) */
    hideNavigation: { type: 'boolean', defaultValue: false },
    /* 달 이동 비활성화 (버튼은 표시되지만 눌러도 이동하지 않음) */
    disableNavigation: { type: 'boolean', defaultValue: false },
    /* 이동 버튼을 누르면 표시 중인 달 수(numberOfMonths)만큼 한 번에 이동 */
    pagedNavigation: { type: 'boolean', defaultValue: false },
    /* 여러 달을 표시할 때 순서를 뒤집어 최근 달을 먼저 표시 */
    reverseMonths: { type: 'boolean', defaultValue: false },
    /* 연도 선택 상자를 최근 연도부터 표시 (captionLayout이 dropdown / dropdown-years일 때만 적용) */
    reverseYears: { type: 'boolean', defaultValue: false },
    /* 요일, 월 이름 등의 표시 언어 */
    locale: { type: 'select', options: ['en', 'ko'], defaultValue: 'en' },
    /* 이전 / 다음 달 이동 버튼의 Button variant */
    buttonVariant: { type: 'select', options: ['ghost', 'outline', 'secondary', 'default'], defaultValue: 'ghost' },
    /* 선택할 수 없는 날짜 표시 (예: 주말을 disabled로 지정하면 흐리게 표시) */
    disableWeekends: { type: 'boolean', defaultValue: false },
    /* 텍스트 방향 (rtl이면 날짜가 오른쪽부터 배치되고 이동 버튼 방향도 반전) */
    dir: { type: 'select', options: ['ltr', 'rtl'], defaultValue: 'ltr' },
  },

  render: ({ mode, numberOfMonths, ...props }) => (
    <CalendarPreview key={mode} mode={mode} numberOfMonths={Number(numberOfMonths)} {...props} />
  ),

  code: ({ mode, required, captionLayout, numberOfMonths, weekStartsOn, locale, disableWeekends }, formatProps) => {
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
    /*
     * en은 react-day-picker 기본 언어라 생략 가능하지만,
     * 월 선택 상자는 locale이 없으면 브라우저 언어로 표시되므로 이 경우에만 enUS 지정
     */
    const localeName =
      locale === 'ko' ? 'ko' : captionLayout === 'dropdown' || captionLayout === 'dropdown-months' ? 'enUS' : undefined;

    return [
      `import { useState } from 'react';`,
      ...(mode === 'range' ? [`import type { DateRange } from 'react-day-picker';`] : []),
      ...(localeName ? [`import { ${localeName} } from 'react-day-picker/locale';`] : []),
      `import { Calendar } from '@/components/ui/calendar';`,
      '',
      'export const CalendarDemo = () => {',
      `  ${state}`,
      '',
      '  return (',
      '    <Calendar',
      `      mode="${mode}"`,
      ...(required ? ['      required'] : []),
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
          'dir',
        ] as const
      )
        .map((key) => formatProps([key]).trim())
        .filter(Boolean)
        .map((prop) => `      ${prop}`),
      ...(numberOfMonths === '1' ? [] : [`      numberOfMonths={${numberOfMonths}}`]),
      ...(weekStartsOn === 'locale' ? [] : [`      weekStartsOn={${weekStartsOn}}`]),
      ...(localeName ? [`      locale={${localeName}}`] : []),
      ...(disableWeekends ? ['      disabled={{ dayOfWeek: [0, 6] }}'] : []),
      '      className="rounded-lg border"',
      '    />',
      '  );',
      '};',
    ].join('\n');
  },
});
