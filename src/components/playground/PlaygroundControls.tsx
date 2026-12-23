import { type KeyboardEvent, useState } from 'react';
import { XIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  BASIC_GROUP,
  type PlaygroundControls as Controls,
  type PlaygroundControl,
  type PlaygroundValues,
  getControlGroups,
  toTagValues,
} from '@/lib/playground';

interface PlaygroundControlsProps {
  controls: Controls;
  values: PlaygroundValues;
  onChange: (key: string, value: string | boolean) => void;
}

interface ControlFieldProps {
  id: string;
  control: PlaygroundControl;
  value: string | boolean;
  disabled: boolean;
  onChange: (value: string | boolean) => void;
}

/*
 * 여러 값 입력 (입력한 값을 칩으로 표시)
 * Enter / Space로 칩 추가, 입력칸이 비어 있을 때 Backspace로 마지막 칩 삭제, 같은 값은 한 번만 추가
 */
const TagsField = ({
  id,
  value,
  disabled,
  onChange,
}: {
  id: string;
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) => {
  const [draft, setDraft] = useState('');
  const tags = toTagValues(value);

  const addTag = () => {
    const tag = draft.trim();
    if (tag && !tags.includes(tag)) onChange([...tags, tag].join(' '));
    setDraft('');
  };

  const removeTag = (index: number) => onChange(tags.filter((_, i) => i !== index).join(' '));

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    /* 한글 등 조합 중인 입력은 조합이 끝난 뒤 처리 */
    if (event.nativeEvent.isComposing) return;

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      addTag();
    } else if (event.key === 'Backspace' && !draft && tags.length > 0) {
      removeTag(tags.length - 1);
    }
  };

  return (
    <div className="flex min-h-8 w-full flex-wrap items-center gap-1 rounded-lg border border-input bg-transparent px-1 py-1 text-sm transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-disabled:cursor-not-allowed has-disabled:opacity-50 dark:bg-input/30">
      {tags.map((tag, index) => (
        <span
          key={tag}
          className="flex h-5 items-center gap-0.5 rounded-sm bg-muted pr-0.5 pl-1.5 text-xs font-medium text-foreground"
        >
          {tag}
          <button
            type="button"
            aria-label={`${tag} 삭제`}
            disabled={disabled}
            onClick={() => removeTag(index)}
            className="flex size-4 items-center justify-center rounded-sm opacity-50 hover:opacity-100"
          >
            <XIcon className="size-3" />
          </button>
        </span>
      ))}
      <input
        id={id}
        value={draft}
        disabled={disabled}
        onChange={(event) => setDraft(event.target.value.replaceAll(' ', ''))}
        onKeyDown={handleKeyDown}
        onBlur={addTag}
        placeholder={tags.length > 0 ? undefined : '입력 후 Enter'}
        className="h-5 min-w-16 flex-1 bg-transparent px-1 outline-none placeholder:text-muted-foreground"
      />
    </div>
  );
};

/* 제목 아래에 표시할 입력 요소 (셀렉트 박스 / 여러 값 / 비율 / 텍스트) */
const ControlField = ({ id, control, value, disabled, onChange }: ControlFieldProps) => {
  if (control.type === 'select') {
    return (
      <Select value={value as string} onValueChange={onChange} disabled={disabled}>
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
    );
  }

  if (control.type === 'tags') {
    return <TagsField id={id} value={value as string} disabled={disabled} onChange={onChange} />;
  }

  if (control.type === 'ratio') {
    /* 값은 '가로:세로' 형태의 문자열 하나로 저장 */
    const [x = '', y = ''] = (value as string).split(':');
    /* 구분자가 섞이지 않도록 입력한 ':' 제거 */
    const clean = (text: string) => text.replaceAll(':', '');

    return (
      <div className="flex items-center gap-2">
        <Input
          id={id}
          aria-label="가로"
          value={x}
          disabled={disabled}
          onChange={(e) => onChange(`${clean(e.target.value)}:${y}`)}
        />
        <span className="text-sm text-muted-foreground">:</span>
        <Input
          aria-label="세로"
          value={y}
          disabled={disabled}
          onChange={(e) => onChange(`${x}:${clean(e.target.value)}`)}
        />
      </div>
    );
  }

  return <Input id={id} value={value as string} disabled={disabled} onChange={(e) => onChange(e.target.value)} />;
};

/* 컨트롤 제목 (비활성 상태면 흐리게) */
const ControlLabel = ({ id, name, disabled }: { id: string; name: string; disabled: boolean }) => (
  <Label htmlFor={id} className={disabled ? 'text-muted-foreground' : undefined}>
    {name}
  </Label>
);

/* 탭 하나에 속한 컨트롤 목록 */
const ControlList = ({ controls, values, onChange }: PlaygroundControlsProps) => {
  return (
    /* 항목 사이 구분선 (첫 / 마지막 항목은 바깥쪽 여백 제외) */
    <div className="flex flex-col divide-y *:py-4 *:first:pt-0 *:last:pb-0">
      {Object.entries(controls).map(([key, control]) => {
        const id = `control-${key}`;

        /* 다른 컨트롤 값 때문에 적용되지 않으면 비활성화 (숨기지 않아 패널 배치가 바뀌지 않음) */
        const disabled = control.disabled?.when(values) ?? false;
        const label = <ControlLabel id={id} name={key} disabled={disabled} />;

        /* 스위치는 제목과 같은 줄에 표시 */
        if (control.type === 'boolean') {
          return (
            <div key={key} className="flex items-center justify-between gap-2">
              {label}
              <Switch
                id={id}
                checked={values[key] as boolean}
                disabled={disabled}
                onCheckedChange={(checked) => onChange(key, checked)}
              />
            </div>
          );
        }

        /* 그 외에는 제목 아래에 표시 (입력 요소 종류와 관계없이 제목과의 간격 동일) */
        return (
          <div key={key} className="flex flex-col gap-3">
            {label}
            <ControlField
              id={id}
              control={control}
              value={values[key]}
              disabled={disabled}
              onChange={(value) => onChange(key, value)}
            />
          </div>
        );
      })}
    </div>
  );
};

/*
 * Props 패널: 컨트롤의 group별로 탭을 나눠 표시 (컨트롤이 없거나 basic 하나뿐이어도 탭으로 표시)
 * basic은 컴포넌트 자체의 props, 그 외 탭은 Usage 예시를 구성하는 값
 */
export const PlaygroundControls = ({ controls, values, onChange }: PlaygroundControlsProps) => {
  const groups = getControlGroups(controls);

  return (
    /* 탭은 패널 가장자리까지 꽉 차게 표시하고, 여백은 탭 내용에만 적용 */
    <Tabs defaultValue={BASIC_GROUP} className="gap-0">
      <TabsList variant="line" className="w-full gap-0 rounded-none border-b p-0 group-data-horizontal/tabs:h-10">
        {groups.map((group) => (
          /*
           * 선택 표시 밑줄을 탭 목록의 아래 구분선과 겹치도록 배치
           * 포커스 테두리는 표시하지 않음 (패널 가장자리에 붙어 있어 테두리가 잘려 보이므로)
           */
          <TabsTrigger
            key={group}
            value={group}
            className="h-full rounded-none border-0 group-data-horizontal/tabs:after:-bottom-px focus-visible:border-transparent focus-visible:ring-0 focus-visible:outline-none"
          >
            {group}
          </TabsTrigger>
        ))}
      </TabsList>
      {groups.map((group) => {
        const groupControls = Object.fromEntries(
          Object.entries(controls).filter(([, control]) => (control.group ?? BASIC_GROUP) === group),
        );

        return (
          <TabsContent key={group} value={group} className="p-4">
            {Object.keys(groupControls).length > 0 ? (
              <ControlList controls={groupControls} values={values} onChange={onChange} />
            ) : (
              <p className="text-sm text-muted-foreground">설정할 props가 없습니다.</p>
            )}
          </TabsContent>
        );
      })}
    </Tabs>
  );
};
