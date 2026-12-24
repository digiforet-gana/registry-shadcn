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
/* disabledItem을 켰을 때 비활성화할 항목 (limit으로 목록을 줄여도 보이도록 두 번째 항목) */
const DISABLED_ITEM = GROUPS[0].items[1];
const PLACEHOLDER = '프레임워크를 선택하세요';

type Side = 'top' | 'right' | 'bottom' | 'left';
type Align = 'start' | 'center' | 'end';

/* Combobox(Root)에 그대로 전달하는 props */
type RootProps = {
  autoHighlight: boolean;
  highlightItemOnHover: boolean;
  defaultOpen: boolean;
  readOnly: boolean;
  openOnInputClick: boolean;
  modal: boolean;
  limit: number;
};

/* ComboboxContent(목록 팝업) 위치 props */
type PositionProps = { side: Side; align: Align; sideOffset: number; alignOffset: number };

/* 목록 안의 구성 (label / separator는 group을 켰을 때만 적용) */
type ListOptions = { group: boolean; label: boolean; separator: boolean; empty: boolean; disabledItem: boolean };

/* 항목 목록 (단일 / 다중 공통): 그룹마다 레이블과 항목, 구분선을 표시 (마지막 그룹의 구분선은 컴포넌트에서 자동으로 숨김) */
const ComboboxOptions = ({ group: grouped, label, separator, empty, disabledItem }: ListOptions) => (
  <>
    {empty && <ComboboxEmpty>검색 결과가 없습니다.</ComboboxEmpty>}
    {grouped ? (
      <ComboboxList>
        {(group: Group) => (
          <ComboboxGroup key={group.label} items={group.items}>
            {label && <ComboboxLabel>{group.label}</ComboboxLabel>}
            <ComboboxCollection>
              {(item: string) => (
                <ComboboxItem key={item} value={item} disabled={disabledItem && item === DISABLED_ITEM}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxCollection>
            {separator && <ComboboxSeparator />}
          </ComboboxGroup>
        )}
      </ComboboxList>
    ) : (
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item} disabled={disabledItem && item === DISABLED_ITEM}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    )}
  </>
);

type MultipleComboboxProps = {
  hasDefaultValue: boolean;
  showRemove: boolean;
  disabled: boolean;
  invalid: boolean;
  rootProps: RootProps;
  positionProps: PositionProps;
  listOptions: ListOptions;
};

/* 다중 선택: 선택한 값을 칩으로 표시하고, 칩 영역을 기준(anchor)으로 목록을 띄움 */
const MultipleCombobox = ({
  hasDefaultValue,
  showRemove,
  disabled,
  invalid,
  rootProps,
  positionProps,
  listOptions,
}: MultipleComboboxProps) => {
  const anchor = useComboboxAnchor();

  return (
    <Combobox
      multiple
      items={listOptions.group ? GROUPS : FLAT_ITEMS}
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
        <ComboboxOptions {...listOptions} />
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
      unit: 'px',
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
      unit: 'px',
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
    /* 끄면 마우스를 올려도 강조되지 않고 방향키로 이동한 항목만 강조 */
    highlightItemOnHover: {
      type: 'boolean',
      defaultValue: true,
    },
    openOnInputClick: {
      type: 'boolean',
      defaultValue: true,
    },
    disabled: { type: 'boolean', defaultValue: false },
    disabledItem: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.disabled === true },
    },
    readOnly: {
      type: 'boolean',
      defaultValue: false,
    },
    'aria-invalid': {
      type: 'boolean',
      defaultValue: false,
    },

    /* group: 항목을 묶어서 표시하는 예시 구성 (ComboboxGroup + ComboboxCollection, 끄면 한 목록) */
    group: {
      type: 'boolean',
      defaultValue: true,
      group: 'group',
    },
    label: {
      type: 'boolean',
      defaultValue: true,
      group: 'group',
      disabled: { when: (values) => values.group !== true },
    },
    separator: {
      type: 'boolean',
      defaultValue: true,
      group: 'group',
      disabled: { when: (values) => values.group !== true },
    },
    /* empty: 검색 결과가 없을 때 표시하는 문구 (ComboboxEmpty) */
    empty: {
      type: 'boolean',
      defaultValue: true,
      group: 'empty',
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
    disabledItem,
    limit,
    group,
    label,
    separator,
    empty,
    defaultValue,
    ...rest
  }) => {
    const { 'aria-invalid': invalid, ...rootRest } = rest;
    const rootProps = { ...rootRest, limit: limit === 'none' ? -1 : Number(limit) };
    const positionProps = { side, align, sideOffset: Number(sideOffset), alignOffset: Number(alignOffset) };
    const listOptions = { group, label, separator, empty, disabledItem };

    /* defaultOpen / defaultValue는 처음 렌더링될 때만 적용되므로 key로 다시 생성 */
    return multiple ? (
      <MultipleCombobox
        key={`multiple-${rootProps.defaultOpen}-${defaultValue}`}
        hasDefaultValue={defaultValue}
        showRemove={showRemove}
        disabled={disabled}
        invalid={invalid}
        rootProps={rootProps}
        positionProps={positionProps}
        listOptions={listOptions}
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
          <ComboboxOptions {...listOptions} />
        </ComboboxContent>
      </Combobox>
    );
  },

  code: (
    {
      multiple,
      showTrigger,
      showClear,
      disabled,
      disabledItem,
      limit,
      sideOffset,
      alignOffset,
      group,
      label,
      separator,
      empty,
      defaultValue,
    },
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
    const groupComponents = group
      ? [
          'ComboboxCollection',
          'ComboboxGroup',
          ...(label ? ['ComboboxLabel'] : []),
          ...(separator ? ['ComboboxSeparator'] : []),
        ]
      : [];
    const emptyComponents = empty ? ['ComboboxEmpty'] : [];
    const sortImports = (names: string[]) => [...names].sort().map((name) => `  ${name},`);
    const invalid = formatProps(['aria-invalid']);
    /* limit / sideOffset / alignOffset은 숫자 prop이므로 직접 출력 */
    const rootProps = `${formatProps(['autoHighlight', 'highlightItemOnHover', 'defaultOpen', 'openOnInputClick', 'modal'])}${limit === 'none' ? '' : ` limit={${limit}}`}${formatProps(['readOnly'])}`;
    const position = `${formatProps(['side', 'align'])}${sideOffset === '6' ? '' : ` sideOffset={${sideOffset}}`}${alignOffset === '0' ? '' : ` alignOffset={${alignOffset}}`}`;
    const itemOpen = `<ComboboxItem key={item} value={item}${disabledItem ? ` disabled={item === '${DISABLED_ITEM}'}` : ''}>`;
    const listLines = group
      ? [
          '<ComboboxList>',
          '  {(group: (typeof groups)[number]) => (',
          '    <ComboboxGroup key={group.label} items={group.items}>',
          ...(label ? ['      <ComboboxLabel>{group.label}</ComboboxLabel>'] : []),
          '      <ComboboxCollection>',
          '        {(item: string) => (',
          `          ${itemOpen}`,
          '            {item}',
          '          </ComboboxItem>',
          '        )}',
          '      </ComboboxCollection>',
          ...(separator ? ['      <ComboboxSeparator />'] : []),
          '    </ComboboxGroup>',
          '  )}',
          '</ComboboxList>',
        ]
      : [
          '<ComboboxList>',
          '  {(item: string) => (',
          `    ${itemOpen}`,
          '      {item}',
          '    </ComboboxItem>',
          '  )}',
          '</ComboboxList>',
        ];
    const options = [...(empty ? ['<ComboboxEmpty>검색 결과가 없습니다.</ComboboxEmpty>'] : []), ...listLines];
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
          'ComboboxItem',
          'ComboboxList',
          'ComboboxValue',
          ...groupComponents,
          ...emptyComponents,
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
        'ComboboxInput',
        'ComboboxItem',
        'ComboboxList',
        ...groupComponents,
        ...emptyComponents,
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
