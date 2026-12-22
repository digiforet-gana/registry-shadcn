import { useState } from 'react';
import { definePlayground } from '@/lib/playground';
import { DatePicker } from './date-picker';

type PreviewProps = {
  placeholder: string;
  captionLayout: 'label' | 'dropdown';
  disablePast: boolean;
  closeOnSelect: boolean;
  disabled: boolean;
  'aria-invalid': boolean;
};

/* 선택한 날짜를 상태로 관리하는 미리보기 (Usage와 같은 구성) */
const DatePickerPreview = ({ captionLayout, disablePast, ...props }: PreviewProps) => {
  const [date, setDate] = useState<Date>();

  return (
    <DatePicker
      value={date}
      onValueChange={setDate}
      calendarProps={{ captionLayout, disabled: disablePast ? { before: new Date() } : undefined }}
      {...props}
    />
  );
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'DatePicker',
  importPath: '@/components/ui/date-picker',
  controls: {
    /* 선택한 날짜가 없을 때 표시할 문구 */
    placeholder: { type: 'text', defaultValue: 'YYYY-MM-DD' },
    /*
     * 달력 상단의 연 / 월 표시 방식 (calendarProps의 captionLayout 예시)
     * label : "2026년 12월" 글자로 표시하고 화살표로 한 달씩 이동
     * dropdown : 연도, 월 선택 상자로 표시해서 바로 이동 (생년월일처럼 먼 날짜를 선택할 때 유용)
     */
    captionLayout: { type: 'select', options: ['label', 'dropdown'], defaultValue: 'label' },
    /* 오늘 이전 날짜 선택 불가 (컴포넌트 prop 아님, calendarProps의 disabled 예시) */
    disablePast: { type: 'boolean', defaultValue: false },
    /* 날짜를 선택하면 달력 닫기 */
    closeOnSelect: { type: 'boolean', defaultValue: true },
    disabled: { type: 'boolean', defaultValue: false },
    /* 유효성 검사 실패 상태 (빨간 테두리 / 링 표시) */
    'aria-invalid': { type: 'boolean', defaultValue: false },
  },

  render: (props) => <DatePickerPreview {...props} />,

  code: ({ captionLayout, disablePast }, formatProps) => {
    const calendarOptions = [
      ...(captionLayout === 'dropdown' ? [`captionLayout: 'dropdown'`] : []),
      ...(disablePast ? ['disabled: { before: new Date() }'] : []),
    ];

    const props = [
      'value={date}',
      'onValueChange={setDate}',
      /* 기본값과 다른 prop만 한 줄씩 표시 */
      ...(['placeholder', 'closeOnSelect', 'disabled', 'aria-invalid'] as const)
        .map((key) => formatProps([key]).trim())
        .filter(Boolean),
      ...(calendarOptions.length ? [`calendarProps={{ ${calendarOptions.join(', ')} }}`] : []),
    ];

    return [
      `import { useState } from 'react';`,
      `import { DatePicker } from '@/components/ui/date-picker';`,
      '',
      'export const DatePickerDemo = () => {',
      '  const [date, setDate] = useState<Date>();',
      '',
      '  return (',
      '    <DatePicker',
      ...props.map((prop) => `      ${prop}`),
      '    />',
      '  );',
      '};',
    ].join('\n');
  },
});
