import { Fragment } from 'react';
import { definePlayground } from '@/lib/playground';
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from './combobox';

const FRAMEWORKS = ['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix', 'Astro'];

type Side = 'top' | 'right' | 'bottom' | 'left' | 'inline-start' | 'inline-end';
type Align = 'start' | 'center' | 'end';

/* Combobox(Root)에 그대로 전달하는 props */
type RootProps = {
  autoHighlight: boolean;
  defaultOpen: boolean;
  readOnly: boolean;
  required: boolean;
  openOnInputClick: boolean;
  loopFocus: boolean;
  modal: boolean;
  limit: number;
};

/* ComboboxContent(목록 팝업) 위치 props */
type PositionProps = { side: Side; align: Align; sideOffset: number; alignOffset: number };

/* 항목 목록 (단일 / 다중 공통) */
const ComboboxOptions = () => (
  <>
    <ComboboxEmpty>No items found.</ComboboxEmpty>
    <ComboboxList>
      {(item: string) => (
        <ComboboxItem key={item} value={item}>
          {item}
        </ComboboxItem>
      )}
    </ComboboxList>
  </>
);

type MultipleComboboxProps = {
  placeholder: string;
  showRemove: boolean;
  disabled: boolean;
  invalid: boolean;
  rootProps: RootProps;
  positionProps: PositionProps;
};

/* 다중 선택: 선택한 값을 칩으로 표시하고, 칩 영역을 기준(anchor)으로 목록을 띄움 */
const MultipleCombobox = ({
  placeholder,
  showRemove,
  disabled,
  invalid,
  rootProps,
  positionProps,
}: MultipleComboboxProps) => {
  const anchor = useComboboxAnchor();

  return (
    <Combobox multiple items={FRAMEWORKS} defaultValue={[FRAMEWORKS[0]]} {...rootProps} disabled={disabled}>
      <ComboboxChips ref={anchor} className="w-full max-w-xs">
        <ComboboxValue>
          {(values: string[]) => (
            <Fragment>
              {values.map((value) => (
                <ComboboxChip key={value} showRemove={showRemove}>
                  {value}
                </ComboboxChip>
              ))}
              <ComboboxChipsInput
                placeholder={values.length > 0 ? undefined : placeholder}
                aria-invalid={invalid || undefined}
              />
            </Fragment>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor} {...positionProps}>
        <ComboboxOptions />
      </ComboboxContent>
    </Combobox>
  );
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Combobox',
  importPath: '@/components/ui/combobox',
  controls: {
    /* 여러 개 선택 (선택한 값을 칩으로 표시) */
    multiple: { type: 'boolean', defaultValue: false },
    /* 처음 선택된 값 (단일 선택일 때만 적용, 다중 선택은 첫 항목이 선택된 상태로 시작) */
    defaultValue: { type: 'select', options: ['none', ...FRAMEWORKS], defaultValue: 'none' },
    placeholder: { type: 'text', defaultValue: 'Select a framework' },
    /* 입력란 우측 목록 열기(▼) 버튼 표시 (단일 선택일 때만 적용) */
    showTrigger: { type: 'boolean', defaultValue: true },
    /* 입력란 우측에 선택 값 지우기(X) 버튼 표시 (단일 선택일 때만 적용) */
    showClear: { type: 'boolean', defaultValue: false },
    /* 칩 우측 삭제(X) 버튼 표시 (ComboboxChip의 showRemove, 다중 선택일 때만 적용) */
    showRemove: { type: 'boolean', defaultValue: true },
    /* 입력하는 동안 첫 번째 일치 항목을 자동으로 강조 (Enter로 바로 선택 가능) */
    autoHighlight: { type: 'boolean', defaultValue: false },
    /* 처음 렌더링될 때 목록이 열린 상태로 시작 */
    defaultOpen: { type: 'boolean', defaultValue: false },
    /* 입력란을 클릭하면 목록 열기 (끄면 입력하거나 ▼ 버튼을 눌러야 열림) */
    openOnInputClick: { type: 'boolean', defaultValue: true },
    /* 키보드 방향키로 목록 끝에 도달하면 입력란을 거쳐 처음 항목으로 순환 이동 */
    loopFocus: { type: 'boolean', defaultValue: true },
    /* 목록이 열려 있는 동안 페이지 스크롤과 바깥 요소 상호작용 차단 */
    modal: { type: 'boolean', defaultValue: false },
    /* 목록에 표시할 최대 항목 수 (-1이면 제한 없음) */
    limit: { type: 'select', options: ['-1', '2', '3'], defaultValue: '-1' },
    /* 입력란 기준으로 목록이 표시될 방향 (공간이 부족하면 반대쪽으로 자동 전환, inline-*은 글 방향 기준 좌우) */
    side: {
      type: 'select',
      options: ['top', 'right', 'bottom', 'left', 'inline-start', 'inline-end'],
      defaultValue: 'bottom',
    },
    /* side 방향에 수직인 축 기준 정렬 */
    align: { type: 'select', options: ['start', 'center', 'end'], defaultValue: 'start' },
    /* 입력란과 목록 사이 간격 / align 방향 이동 거리 (px) */
    sideOffset: { type: 'select', options: ['0', '6', '12', '24'], defaultValue: '6' },
    alignOffset: { type: 'select', options: ['0', '4', '8', '16'], defaultValue: '0' },
    disabled: { type: 'boolean', defaultValue: false },
    /* 값을 볼 수는 있지만 입력 / 선택 / 삭제할 수 없음 */
    readOnly: { type: 'boolean', defaultValue: false },
    /* 폼 제출 시 선택 필수 */
    required: { type: 'boolean', defaultValue: false },
    /* 폼 검증 실패 등 오류 상태 표시 */
    'aria-invalid': { type: 'boolean', defaultValue: false },
  },

  render: ({
    multiple,
    defaultValue,
    placeholder,
    showTrigger,
    showClear,
    showRemove,
    side,
    align,
    sideOffset,
    alignOffset,
    disabled,
    limit,
    ...rest
  }) => {
    const { 'aria-invalid': invalid, ...rootRest } = rest;
    const rootProps = { ...rootRest, limit: Number(limit) };
    const positionProps = { side, align, sideOffset: Number(sideOffset), alignOffset: Number(alignOffset) };

    /* defaultOpen / defaultValue는 처음 렌더링될 때만 적용되므로 key로 다시 생성 */
    return multiple ? (
      <MultipleCombobox
        key={`multiple-${rootProps.defaultOpen}`}
        placeholder={placeholder}
        showRemove={showRemove}
        disabled={disabled}
        invalid={invalid}
        rootProps={rootProps}
        positionProps={positionProps}
      />
    ) : (
      <Combobox
        key={`single-${defaultValue}-${rootProps.defaultOpen}`}
        items={FRAMEWORKS}
        defaultValue={defaultValue === 'none' ? undefined : defaultValue}
        {...rootProps}
      >
        <ComboboxInput
          placeholder={placeholder}
          showTrigger={showTrigger}
          showClear={showClear}
          disabled={disabled}
          aria-invalid={invalid || undefined}
        />
        <ComboboxContent {...positionProps}>
          <ComboboxOptions />
        </ComboboxContent>
      </Combobox>
    );
  },

  code: ({ multiple, placeholder, showTrigger, showClear, disabled, limit, sideOffset, alignOffset }, formatProps) => {
    const data = `const frameworks = [${FRAMEWORKS.map((name) => `'${name}'`).join(', ')}];`;
    const invalid = formatProps(['aria-invalid']);
    /* limit / sideOffset / alignOffset은 숫자 prop이므로 직접 출력 (기본값 -1 / 6 / 0) */
    const rootProps = `${formatProps(['autoHighlight', 'defaultOpen', 'openOnInputClick', 'loopFocus', 'modal'])}${limit === '-1' ? '' : ` limit={${limit}}`}${formatProps(['readOnly', 'required'])}`;
    const position = `${formatProps(['side', 'align'])}${sideOffset === '6' ? '' : ` sideOffset={${sideOffset}}`}${alignOffset === '0' ? '' : ` alignOffset={${alignOffset}}`}`;
    const options = [
      '<ComboboxEmpty>No items found.</ComboboxEmpty>',
      '<ComboboxList>',
      '  {(item: string) => (',
      '    <ComboboxItem key={item} value={item}>',
      '      {item}',
      '    </ComboboxItem>',
      '  )}',
      '</ComboboxList>',
    ];
    const indent = (lines: string[], spaces: number) => lines.map((line) => ' '.repeat(spaces) + line);

    /* 다중 선택은 useComboboxAnchor 훅을 사용하므로 컴포넌트 형태로 표시 */
    if (multiple) {
      return [
        `import { Fragment } from 'react';`,
        'import {',
        '  Combobox,',
        '  ComboboxChip,',
        '  ComboboxChips,',
        '  ComboboxChipsInput,',
        '  ComboboxContent,',
        '  ComboboxEmpty,',
        '  ComboboxItem,',
        '  ComboboxList,',
        '  ComboboxValue,',
        '  useComboboxAnchor,',
        `} from '@/components/ui/combobox';`,
        '',
        data,
        '',
        '/* 선택한 값을 칩으로 표시하고, 칩 영역을 기준(anchor)으로 목록을 띄움 */',
        'export const MultipleCombobox = () => {',
        '  const anchor = useComboboxAnchor();',
        '',
        '  return (',
        `    <Combobox multiple items={frameworks} defaultValue={[frameworks[0]]}${rootProps}${disabled ? ' disabled' : ''}>`,
        '      <ComboboxChips ref={anchor} className="w-full max-w-xs">',
        '        <ComboboxValue>',
        '          {(values: string[]) => (',
        '            <Fragment>',
        '              {values.map((value) => (',
        `                <ComboboxChip key={value}${formatProps(['showRemove'])}>{value}</ComboboxChip>`,
        '              ))}',
        `              <ComboboxChipsInput placeholder={values.length > 0 ? undefined : '${placeholder}'}${invalid} />`,
        '            </Fragment>',
        '          )}',
        '        </ComboboxValue>',
        '      </ComboboxChips>',
        `      <ComboboxContent anchor={anchor}${position}>`,
        ...indent(options, 8),
        '      </ComboboxContent>',
        '    </Combobox>',
        '  );',
        '};',
      ].join('\n');
    }

    return [
      'import {',
      '  Combobox,',
      '  ComboboxContent,',
      '  ComboboxEmpty,',
      '  ComboboxInput,',
      '  ComboboxItem,',
      '  ComboboxList,',
      `} from '@/components/ui/combobox';`,
      '',
      data,
      '',
      `<Combobox items={frameworks}${formatProps(['defaultValue'])}${rootProps}>`,
      `  <ComboboxInput placeholder="${placeholder}"${showTrigger ? '' : ' showTrigger={false}'}${showClear ? ' showClear' : ''}${disabled ? ' disabled' : ''}${invalid} />`,
      `  <ComboboxContent${position}>`,
      ...indent(options, 4),
      '  </ComboboxContent>',
      '</Combobox>',
    ].join('\n');
  },
});
