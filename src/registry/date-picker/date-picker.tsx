import * as React from 'react';
import { ko } from 'react-day-picker/locale';
import { cn } from 'cn';
import { CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

type CalendarProps = Omit<
  Extract<React.ComponentProps<typeof Calendar>, { mode: 'single' }>,
  'mode' | 'selected' | 'onSelect' | 'locale'
>;

type DatePickerProps = Omit<React.ComponentProps<typeof Button>, 'value' | 'defaultValue' | 'onChange'> & {
  /* 선택한 날짜 (지정하면 외부에서 값 관리) */
  value?: Date;
  /* 처음 선택되어 있는 날짜 (value 없이 내부에서 값 관리) */
  defaultValue?: Date;
  onValueChange?: (date: Date | undefined) => void;
  /* 선택한 날짜가 없을 때 표시할 문구 */
  placeholder?: string;
  /* 트리거에 표시할 날짜 형식 (기본: YYYY-MM-DD) */
  formatDate?: (date: Date) => string;
  /* 날짜를 선택하면 달력 닫기 */
  closeOnSelect?: boolean;
  /* 달력에 전달할 옵션 (선택할 수 없는 날짜 disabled 등, 달력 언어는 한국어로 고정) */
  calendarProps?: CalendarProps;
};

/* 날짜를 YYYY-MM-DD 형식으로 변환 (toISOString은 UTC 기준이라 날짜가 하루 밀릴 수 있으므로 로컬 날짜 사용) */
const defaultFormatDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

function DatePicker(allProps: DatePickerProps) {
  const {
    value: valueProp,
    defaultValue,
    onValueChange,
    placeholder = 'YYYY-MM-DD',
    formatDate = defaultFormatDate,
    closeOnSelect = true,
    calendarProps,
    className,
    ...props
  } = allProps;

  const [open, setOpen] = React.useState(false);
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);

  /* value prop을 전달하면 외부에서 값 관리 (value={undefined}로 선택 해제 가능) */
  const isControlled = 'value' in allProps;
  const value = isControlled ? valueProp : uncontrolledValue;

  const handleSelect = (date: Date | undefined) => {
    if (!isControlled) setUncontrolledValue(date);
    onValueChange?.(date);
    if (closeOnSelect) setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          data-slot="date-picker"
          data-empty={!value}
          variant="outline"
          className={cn('w-60 justify-start font-normal data-[empty=true]:text-muted-foreground', className)}
          {...props}
        >
          <CalendarIcon data-icon="inline-start" />
          <span className="truncate">{value ? formatDate(value) : placeholder}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={value}
          onSelect={handleSelect}
          /* 달력을 열면 선택한 날짜가 있는 달부터 표시 */
          defaultMonth={value}
          locale={ko}
          {...calendarProps}
        />
      </PopoverContent>
    </Popover>
  );
}

export { DatePicker };
