import { definePlayground } from '@/lib/playground';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from './select';

const FRUITS = ['Apple', 'Banana', 'Blueberry', 'Grapes', 'Pineapple'];
/* disabledItem을 켰을 때 비활성화할 항목 */
const DISABLED_FRUIT = 'Grapes';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Select',
  importPath: '@/components/ui/select',
  controls: {
    size: { type: 'select', options: ['default', 'sm'], defaultValue: 'default' },
    /* item-aligned: 선택된 항목이 트리거 위치에 겹쳐서 열림, popper: 트리거 아래로 열림 */
    position: { type: 'select', options: ['item-aligned', 'popper'], defaultValue: 'item-aligned' },
    /* 트리거 기준으로 목록이 표시될 방향 (position이 popper일 때만 적용) */
    side: { type: 'select', options: ['top', 'right', 'bottom', 'left'], defaultValue: 'bottom' },
    /* side 방향에 수직인 축 기준 정렬 (position이 popper일 때만 적용) */
    align: { type: 'select', options: ['start', 'center', 'end'], defaultValue: 'center' },
    /* 트리거와의 간격 / align 방향 이동 거리 (px, position이 popper일 때만 적용) */
    sideOffset: { type: 'select', options: ['0', '4', '8', '16'], defaultValue: '0' },
    alignOffset: { type: 'select', options: ['0', '4', '8', '16'], defaultValue: '0' },
    /* 처음 선택되어 있는 항목 (none이면 placeholder 표시) */
    defaultValue: {
      type: 'select',
      options: ['none', ...FRUITS.map((fruit) => fruit.toLowerCase())],
      defaultValue: 'none',
    },
    placeholder: { type: 'text', defaultValue: 'Select a fruit' },
    /* 텍스트 방향 (rtl이면 체크 표시가 왼쪽, 정렬이 오른쪽 기준) */
    dir: { type: 'select', options: ['ltr', 'rtl'], defaultValue: 'ltr' },
    disabled: { type: 'boolean', defaultValue: false },
    /* 폼 제출 시 선택 필수 */
    required: { type: 'boolean', defaultValue: false },
    /* 폼 검증 실패 등 오류 상태 표시 */
    'aria-invalid': { type: 'boolean', defaultValue: false },
    /* 일부 항목(SelectItem)만 비활성화 */
    disabledItem: { type: 'boolean', defaultValue: false },
  },

  render: ({
    size,
    position,
    side,
    align,
    sideOffset,
    alignOffset,
    defaultValue,
    placeholder,
    dir,
    disabled,
    required,
    'aria-invalid': ariaInvalid,
    disabledItem,
  }) => (
    <Select
      /* defaultValue는 처음 렌더링할 때만 적용되므로 바뀌면 다시 생성 */
      key={defaultValue}
      defaultValue={defaultValue === 'none' ? undefined : defaultValue}
      dir={dir}
      disabled={disabled}
      required={required}
    >
      <SelectTrigger size={size} aria-invalid={ariaInvalid} className="w-48">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent
        position={position}
        side={side}
        align={align}
        sideOffset={Number(sideOffset)}
        alignOffset={Number(alignOffset)}
      >
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          {FRUITS.map((fruit) => (
            <SelectItem key={fruit} value={fruit.toLowerCase()} disabled={disabledItem && fruit === DISABLED_FRUIT}>
              {fruit}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  ),

  code: ({ sideOffset, alignOffset, defaultValue, placeholder, disabledItem }, formatProps) => {
    const items = FRUITS.map((fruit) => {
      const disabledAttr = disabledItem && fruit === DISABLED_FRUIT ? ' disabled' : '';
      return `      <SelectItem value="${fruit.toLowerCase()}"${disabledAttr}>${fruit}</SelectItem>`;
    });
    /* none은 defaultValue를 지정하지 않은 상태 */
    const defaultValueAttr = defaultValue === 'none' ? '' : ` defaultValue="${defaultValue}"`;
    /* sideOffset / alignOffset은 숫자 prop이므로 직접 출력 (기본값 0) */
    const offsetAttrs = `${sideOffset === '0' ? '' : ` sideOffset={${sideOffset}}`}${alignOffset === '0' ? '' : ` alignOffset={${alignOffset}}`}`;

    return [
      `import {`,
      `  Select,`,
      `  SelectContent,`,
      `  SelectGroup,`,
      `  SelectItem,`,
      `  SelectLabel,`,
      `  SelectTrigger,`,
      `  SelectValue,`,
      `} from '@/components/ui/select';`,
      '',
      `<Select${defaultValueAttr}${formatProps(['dir', 'disabled', 'required'])}>`,
      `  <SelectTrigger${formatProps(['size', 'aria-invalid'])} className="w-48">`,
      `    <SelectValue placeholder="${placeholder}" />`,
      '  </SelectTrigger>',
      `  <SelectContent${formatProps(['position', 'side', 'align'])}${offsetAttrs}>`,
      '    <SelectGroup>',
      '      <SelectLabel>Fruits</SelectLabel>',
      ...items,
      '    </SelectGroup>',
      '  </SelectContent>',
      '</Select>',
    ].join('\n');
  },
});
