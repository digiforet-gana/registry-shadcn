import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import type { PlaygroundControls as Controls, PlaygroundValues } from '@/lib/playground';

interface PlaygroundControlsProps {
  controls: Controls;
  values: PlaygroundValues;
  onChange: (key: string, value: string | boolean) => void;
}

export const PlaygroundControls = ({ controls, values, onChange }: PlaygroundControlsProps) => {
  return (
    /* 항목 사이 구분선 (첫 / 마지막 항목은 바깥쪽 여백 제외) */
    <div className="flex flex-col divide-y *:py-4 *:first:pt-0 *:last:pb-0">
      {Object.entries(controls).map(([key, control]) => {
        const id = `control-${key}`;

        if (control.type === 'boolean') {
          return (
            <div key={key} className="flex items-center justify-between gap-2">
              <Label htmlFor={id}>{key}</Label>
              <Switch id={id} checked={values[key] as boolean} onCheckedChange={(checked) => onChange(key, checked)} />
            </div>
          );
        }

        /* 선택지가 2개인 경우 (예: single / multiple, vertical / horizontal) 한눈에 비교할 수 있도록 라디오로 표시 */
        if (control.type === 'select' && control.options.length === 2) {
          return (
            <div key={key} className="flex flex-col gap-3">
              <Label id={id}>{key}</Label>
              <RadioGroup
                value={values[key] as string}
                onValueChange={(value) => onChange(key, value)}
                aria-labelledby={id}
                className="flex flex-wrap gap-x-4 gap-y-2"
              >
                {control.options.map((option) => (
                  <div key={option} className="flex items-center gap-2">
                    <RadioGroupItem id={`${id}-${option}`} value={option} />
                    <Label htmlFor={`${id}-${option}`} className="font-normal">
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          );
        }

        return (
          <div key={key} className="flex flex-col gap-2">
            <Label htmlFor={id}>{key}</Label>

            {control.type === 'select' ? (
              <Select value={values[key] as string} onValueChange={(value) => onChange(key, value)}>
                <SelectTrigger id={id} className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent position="popper">
                  {control.options.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <Input id={id} value={values[key] as string} onChange={(e) => onChange(key, e.target.value)} />
            )}
          </div>
        );
      })}
    </div>
  );
};
