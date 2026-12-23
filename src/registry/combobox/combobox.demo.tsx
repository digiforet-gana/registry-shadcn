import { Fragment } from 'react';
import { definePlayground } from '@/lib/playground';
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxValue,
  useComboboxAnchor,
} from './combobox';

/* 그룹으로 묶은 항목 (Combobox의 items에 { items: [...] } 형태의 그룹 배열을 넘기면 그룹 단위로 필터링) */
const GROUPS = [
  { label: 'React 기반', items: ['Next.js', 'Remix'] },
  { label: 'Vue 기반', items: ['Nuxt.js'] },
  { label: '기타', items: ['SvelteKit', 'Astro'] },
];
type Group = (typeof GROUPS)[number];
/* group을 끄면 그룹 없이 한 목록으로 표시 */
const FLAT_ITEMS = GROUPS.flatMap((group) => group.items);
/* defaultValue를 켰을 때 처음 선택된 값 (첫 번째 그룹의 첫 항목) */
const DEFAULT_VALUE = GROUPS[0].items[0];
const PLACEHOLDER = '프레임워크를 선택하세요';

type Side = 'top' | 'right' | 'bottom' | 'left';
type Align = 'start' | 'center' | 'end';

/* Combobox(Root)에 그대로 전달하는 props */
type RootProps = {
  autoHighlight: boolean;
  defaultOpen: boolean;
  readOnly: boolean;
  openOnInputClick: boolean;
  loopFocus: boolean;
  modal: boolean;
  limit: number;
};

/* ComboboxContent(목록 팝업) 위치 props */
type PositionProps = { side: Side; align: Align; sideOffset: number; alignOffset: number };

/* 항목 목록 (단일 / 다중 공통): 그룹마다 레이블과 항목, 구분선을 표시 (마지막 그룹의 구분선은 컴포넌트에서 자동으로 숨김) */
const ComboboxOptions = ({ group: grouped }: { group: boolean }) => (
  <>
    <ComboboxEmpty>검색 결과가 없습니다.</ComboboxEmpty>
    {grouped ? (
      <ComboboxList>
        {(group: Group) => (
          <ComboboxGroup key={group.label} items={group.items}>
            <ComboboxLabel>{group.label}</ComboboxLabel>
            <ComboboxCollection>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxCollection>
            <ComboboxSeparator />
          </ComboboxGroup>
        )}
      </ComboboxList>
    ) : (
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    )}
  </>
);

type MultipleComboboxProps = {
  hasDefaultValue: boolean;
  group: boolean;
  showRemove: boolean;
  disabled: boolean;
  invalid: boolean;
  rootProps: RootProps;
  positionProps: PositionProps;
};

/* 다중 선택: 선택한 값을 칩으로 표시하고, 칩 영역을 기준(anchor)으로 목록을 띄움 */
const MultipleCombobox = ({
  hasDefaultValue,
  group,
  showRemove,
  disabled,
  invalid,
  rootProps,
  positionProps,
}: MultipleComboboxProps) => {
  const anchor = useComboboxAnchor();

  return (
    <Combobox
      multiple
      items={group ? GROUPS : FLAT_ITEMS}
      defaultValue={hasDefaultValue ? [DEFAULT_VALUE] : undefined}
      {...rootProps}
      disabled={disabled}
    >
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
                placeholder={values.length > 0 ? undefined : PLACEHOLDER}
                aria-invalid={invalid || undefined}
              />
            </Fragment>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor} {...positionProps}>
        <ComboboxOptions group={group} />
      </ComboboxContent>
    </Combobox>
  );
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Combobox',
  importPath: '@/components/ui/combobox',
  controls: {
    side: {
      type: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      defaultValue: 'bottom',
    },
    sideOffset: {
      type: 'select',
      options: ['0', '6', '12', '24'],
      defaultValue: '6',
    },
    align: {
      type: 'select',
      options: ['start', 'center', 'end'],
      defaultValue: 'start',
    },
    alignOffset: {
      type: 'select',
      options: ['0', '4', '8', '16'],
      defaultValue: '0',
    },
    limit: {
      type: 'select',
      options: ['none', '2', '3'],
      defaultValue: 'none',
    },
    defaultOpen: { type: 'boolean', defaultValue: false },
    /* 처음 선택된 값 (켜면 DEFAULT_VALUE, 끄면 placeholder 표시) */
    defaultValue: {
      type: 'boolean',
      defaultValue: false,
    },
    multiple: {
      type: 'boolean',
      defaultValue: false,
    },
    modal: {
      type: 'boolean',
      defaultValue: false,
    },
    showTrigger: {
      type: 'boolean',
      defaultValue: true,
      disabled: { when: (values) => values.multiple === true },
    },
    showClear: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.multiple === true },
    },
    showRemove: {
      type: 'boolean',
      defaultValue: true,
      disabled: { when: (values) => values.multiple !== true },
    },
    autoHighlight: {
      type: 'boolean',
      defaultValue: false,
    },
    openOnInputClick: {
      type: 'boolean',
      defaultValue: true,
    },
    loopFocus: {
      type: 'boolean',
      defaultValue: true,
    },
    disabled: { type: 'boolean', defaultValue: false },
    readOnly: {
      type: 'boolean',
      defaultValue: false,
    },
    'aria-invalid': {
      type: 'boolean',
      defaultValue: false,
    },

    /* group: 항목을 묶어서 표시하는 예시 구성 (ComboboxGroup + Label + Collection + Separator, 끄면 한 목록) */
    group: {
      type: 'boolean',
      defaultValue: true,
      group: 'group',
    },
  },

  render: ({
    multiple,
    showTrigger,
    showClear,
    showRemove,
    side,
    align,
    sideOffset,
    alignOffset,
    disabled,
    limit,
    group,
    defaultValue,
    ...rest
  }) => {
    const { 'aria-invalid': invalid, ...rootRest } = rest;
    const rootProps = { ...rootRest, limit: limit === 'none' ? -1 : Number(limit) };
    const positionProps = { side, align, sideOffset: Number(sideOffset), alignOffset: Number(alignOffset) };

    /* defaultOpen / defaultValue는 처음 렌더링될 때만 적용되므로 key로 다시 생성 */
    return multiple ? (
      <MultipleCombobox
        key={`multiple-${rootProps.defaultOpen}-${defaultValue}`}
        hasDefaultValue={defaultValue}
        group={group}
        showRemove={showRemove}
        disabled={disabled}
        invalid={invalid}
        rootProps={rootProps}
        positionProps={positionProps}
      />
    ) : (
      <Combobox
        key={`single-${rootProps.defaultOpen}-${defaultValue}`}
        items={group ? GROUPS : FLAT_ITEMS}
        defaultValue={defaultValue ? DEFAULT_VALUE : undefined}
        {...rootProps}
      >
        <ComboboxInput
          placeholder={PLACEHOLDER}
          showTrigger={showTrigger}
          showClear={showClear}
          disabled={disabled}
          aria-invalid={invalid || undefined}
        />
        <ComboboxContent {...positionProps}>
          <ComboboxOptions group={group} />
        </ComboboxContent>
      </Combobox>
    );
  },

  code: (
    { multiple, showTrigger, showClear, disabled, limit, sideOffset, alignOffset, group, defaultValue },
    formatProps,
  ) => {
    const dataName = group ? 'groups' : 'frameworks';
    /* 그룹이면 { label, items } 배열, 아니면 항목 문자열 배열 */
    const data = group
      ? [
          'const groups = [',
          ...GROUPS.map(
            (item) => `  { label: '${item.label}', items: [${item.items.map((name) => `'${name}'`).join(', ')}] },`,
          ),
          '];',
        ]
      : [`const frameworks = [${FLAT_ITEMS.map((name) => `'${name}'`).join(', ')}];`];
    /* 그룹 관련 컴포넌트는 group을 켰을 때만 import */
    const groupComponents = group ? ['ComboboxCollection', 'ComboboxGroup', 'ComboboxLabel', 'ComboboxSeparator'] : [];
    const sortImports = (names: string[]) => [...names].sort().map((name) => `  ${name},`);
    const invalid = formatProps(['aria-invalid']);
    /* limit / sideOffset / alignOffset은 숫자 prop이므로 직접 출력 */
    const rootProps = `${formatProps(['autoHighlight', 'defaultOpen', 'openOnInputClick', 'loopFocus', 'modal'])}${limit === 'none' ? '' : ` limit={${limit}}`}${formatProps(['readOnly'])}`;
    const position = `${formatProps(['side', 'align'])}${sideOffset === '6' ? '' : ` sideOffset={${sideOffset}}`}${alignOffset === '0' ? '' : ` alignOffset={${alignOffset}}`}`;
    const listLines = group
      ? [
          '<ComboboxList>',
          '  {(group: (typeof groups)[number]) => (',
          '    <ComboboxGroup key={group.label} items={group.items}>',
          '      <ComboboxLabel>{group.label}</ComboboxLabel>',
          '      <ComboboxCollection>',
          '        {(item: string) => (',
          '          <ComboboxItem key={item} value={item}>',
          '            {item}',
          '          </ComboboxItem>',
          '        )}',
          '      </ComboboxCollection>',
          '      <ComboboxSeparator />',
          '    </ComboboxGroup>',
          '  )}',
          '</ComboboxList>',
        ]
      : [
          '<ComboboxList>',
          '  {(item: string) => (',
          '    <ComboboxItem key={item} value={item}>',
          '      {item}',
          '    </ComboboxItem>',
          '  )}',
          '</ComboboxList>',
        ];
    const options = ['<ComboboxEmpty>검색 결과가 없습니다.</ComboboxEmpty>', ...listLines];
    const indent = (lines: string[], spaces: number) => lines.map((line) => ' '.repeat(spaces) + line);

    /* 다중 선택은 useComboboxAnchor 훅을 사용하므로 컴포넌트 형태로 표시 */
    if (multiple) {
      return [
        `import { Fragment } from 'react';`,
        'import {',
        ...sortImports([
          'Combobox',
          'ComboboxChip',
          'ComboboxChips',
          'ComboboxChipsInput',
          'ComboboxContent',
          'ComboboxEmpty',
          'ComboboxItem',
          'ComboboxList',
          'ComboboxValue',
          ...groupComponents,
        ]),
        '  useComboboxAnchor,',
        `} from '@/components/ui/combobox';`,
        '',
        ...data,
        '',
        '/* 선택한 값을 칩으로 표시하고, 칩 영역을 기준(anchor)으로 목록을 띄움 */',
        'export const ComboboxDemo = () => {',
        '  const anchor = useComboboxAnchor();',
        '',
        '  return (',
        `    <Combobox multiple items={${dataName}}${defaultValue ? ` defaultValue={['${DEFAULT_VALUE}']}` : ''}${rootProps}${disabled ? ' disabled' : ''}>`,
        '      <ComboboxChips ref={anchor} className="w-full max-w-xs">',
        '        <ComboboxValue>',
        '          {(values: string[]) => (',
        '            <Fragment>',
        '              {values.map((value) => (',
        `                <ComboboxChip key={value}${formatProps(['showRemove'])}>{value}</ComboboxChip>`,
        '              ))}',
        `              <ComboboxChipsInput placeholder={values.length > 0 ? undefined : '${PLACEHOLDER}'}${invalid} />`,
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
      ...sortImports([
        'Combobox',
        'ComboboxContent',
        'ComboboxEmpty',
        'ComboboxInput',
        'ComboboxItem',
        'ComboboxList',
        ...groupComponents,
      ]),
      `} from '@/components/ui/combobox';`,
      '',
      ...data,
      '',
      `<Combobox items={${dataName}}${defaultValue ? ` defaultValue="${DEFAULT_VALUE}"` : ''}${rootProps}>`,
      `  <ComboboxInput placeholder="${PLACEHOLDER}"${showTrigger ? '' : ' showTrigger={false}'}${showClear ? ' showClear' : ''}${disabled ? ' disabled' : ''}${invalid} />`,
      `  <ComboboxContent${position}>`,
      ...indent(options, 4),
      '  </ComboboxContent>',
      '</Combobox>',
    ].join('\n');
  },
});
