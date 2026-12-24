import { useState } from 'react';
import { definePlayground } from '@/lib/playground';
import { DatePicker } from './date-picker';

type PreviewProps = {
  defaultValue: boolean;
  placeholder: string;
  captionLayout: 'label' | 'dropdown';
  disablePast: boolean;
  closeOnSelect: boolean;
  disabled: boolean;
  'aria-invalid': boolean;
};

/* 선택한 날짜를 상태로 관리하는 미리보기 (Usage와 같은 구성) */
const DatePickerPreview = ({ defaultValue, captionLayout, disablePast, ...props }: PreviewProps) => {
  const [date, setDate] = useState<Date | undefined>(() => (defaultValue ? new Date() : undefined));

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
    captionLayout: {
      type: 'select',
      options: ['label', 'dropdown'],
      defaultValue: 'label',
    },
    placeholder: { type: 'text', defaultValue: 'YYYY-MM-DD' },
    /* 처음 선택되어 있는 날짜 (켜면 오늘, 끄면 placeholder 표시) */
    defaultValue: { type: 'boolean', defaultValue: false },
    closeOnSelect: { type: 'boolean', defaultValue: true },
    disablePast: {
      type: 'boolean',
      defaultValue: false,
    },
    disabled: { type: 'boolean', defaultValue: false },
    'aria-invalid': {
      type: 'boolean',
      defaultValue: false,
    },
  },

  /* 처음 날짜는 처음 렌더링될 때만 적용되므로 key로 다시 생성 */
  render: (props) => <DatePickerPreview key={String(props.defaultValue)} {...props} />,

  code: ({ defaultValue, captionLayout, disablePast }, formatProps) => {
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
      defaultValue
        ? '  const [date, setDate] = useState<Date | undefined>(new Date());'
        : '  const [date, setDate] = useState<Date>();',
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
