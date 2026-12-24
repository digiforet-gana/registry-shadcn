import type { ReactNode } from 'react';

export type PlaygroundValues = Record<string, string | boolean>;

type ControlMeta = {
  /*
   * 다른 컨트롤 값에 따라 의미가 없는 컨트롤은 Props 패널에서 비활성화
   * when: 비활성화 조건 (예: { when: (values) => values.type === 'multiple' })
   */
  disabled?: { when: (values: PlaygroundValues) => boolean };
  /*
   * Usage 예시를 구성하는 값(아이콘 표시 여부, 아이콘의 data-icon 등)에만 지정하며, Props 패널의 example 탭에 표시
   * 지정하지 않으면 컴포넌트 자체의 props로 보고 basic 탭에 표시 (이름은 어떤 예시인지 구분하는 용도)
   */
  group?: string;
  /* 값의 단위 (Props 패널의 제목 옆에 괄호로 표시, 예: 'ms' → duration (ms)) */
  unit?: string;
};

/* Props 패널에 표시할 컨트롤 종류 */
export type PlaygroundControl = ControlMeta &
  (
    | { type: 'select'; options: readonly string[]; defaultValue: string }
    | { type: 'boolean'; defaultValue: boolean }
    | { type: 'text'; defaultValue: string }
    /* 가로:세로 비율 (입력칸 2개를 ':'로 이어서 한 줄로 표시, 값은 '16:9' 형태의 문자열) */
    | { type: 'ratio'; defaultValue: string }
    /* 여러 값 입력 (입력 후 Enter / Space로 칩 추가, 값은 입력한 순서대로 공백으로 이은 문자열) */
    | { type: 'tags'; defaultValue: string }
  );

export type PlaygroundControls = Record<string, PlaygroundControl>;

/* 지정한 props 중 기본값과 다른 것만 JSX 속성 문자열로 변환 (예: ' variant="outline" disabled') */
export type FormatProps<K extends string = string> = (keys: K[]) => string;

/* 컨트롤 종류에 따라 render, code 함수에 전달되는 값의 타입 추론 */
type ControlValue<C> = C extends { type: 'boolean' }
  ? boolean
  : C extends { type: 'select'; options: readonly (infer O)[] }
    ? O
    : string;

type ControlValues<T extends PlaygroundControls> = { [K in keyof T]: ControlValue<T[K]> };

export interface Playground {
  /* Usage 코드에 표시할 컴포넌트명과 import 경로 */
  component: string;
  importPath: string;
  controls: PlaygroundControls;
  render: (values: PlaygroundValues) => ReactNode;
  /* 컴포넌트의 prop이 아닌 컨트롤이 있는 경우 등, Usage 코드를 직접 생성할 때 사용 */
  code?: (values: PlaygroundValues, formatProps: FormatProps) => string;
}

export const definePlayground = <const T extends PlaygroundControls>(playground: {
  component: string;
  importPath: string;
  controls: T;
  render: (values: ControlValues<T>) => ReactNode;
  code?: (values: ControlValues<T>, formatProps: FormatProps<Extract<keyof T, string>>) => string;
}) => playground as unknown as Playground;

/*
 * Props 패널의 탭 (항상 basic, example 2개)
 * - basic : 컴포넌트 자체의 props
 * - example : Usage 예시를 구성하는 값 (group을 지정한 컨트롤)
 */
export const getControlTabs = (controls: PlaygroundControls) => {
  const names = Object.keys(controls);

  return [
    { name: 'basic', controlNames: names.filter((name) => !controls[name].group) },
    { name: 'example', controlNames: names.filter((name) => controls[name].group) },
  ];
};

/* tags 값(공백으로 이은 문자열)을 배열로 변환 */
export const toTagValues = (value: string) => value.split(' ').filter(Boolean);

export const getDefaultValues = (controls: PlaygroundControls): PlaygroundValues => {
  return Object.fromEntries(Object.entries(controls).map(([key, control]) => [key, control.defaultValue]));
};

/*
 * 레이아웃 상세 페이지 ↔ 미리보기(iframe) 메시지
 * iframe 주소를 바꾸면 새로고침되어 깜빡이므로, Props 값은 postMessage로 전달
 * - ready : 미리보기가 메시지를 받을 준비가 되면 상세 페이지에 현재 값 요청
 * - values : 상세 페이지가 미리보기에 Props 값 전달
 */
export const PREVIEW_MESSAGE = {
  ready: 'playground-preview:ready',
  values: 'playground-preview:values',
} as const;

export type PreviewValuesMessage = { type: typeof PREVIEW_MESSAGE.values; values: PlaygroundValues };

export const isPreviewMessage = (data: unknown, type: (typeof PREVIEW_MESSAGE)[keyof typeof PREVIEW_MESSAGE]) => {
  return typeof data === 'object' && data !== null && 'type' in data && data.type === type;
};

/* 새 창에서 미리보기를 열 때 Props 값을 전달하기 위해, 기본값과 다른 값만 쿼리 문자열로 변환 */
export const toSearchParams = (controls: PlaygroundControls, values: PlaygroundValues) => {
  const params = new URLSearchParams();

  for (const [key, control] of Object.entries(controls)) {
    if (values[key] !== control.defaultValue) params.set(key, String(values[key]));
  }

  return params;
};

/* 쿼리 문자열에 없는 값은 기본값 사용 (select 옵션에 없는 값도 기본값으로 처리) */
export const fromSearchParams = (controls: PlaygroundControls, params: URLSearchParams): PlaygroundValues => {
  return Object.fromEntries(
    Object.entries(controls).map(([key, control]) => {
      const value = params.get(key);

      if (value === null) return [key, control.defaultValue];
      if (control.type === 'boolean') return [key, value === 'true'];
      if (control.type === 'select' && !control.options.includes(value)) return [key, control.defaultValue];
      return [key, value];
    }),
  );
};

const createFormatProps = (controls: PlaygroundControls, values: PlaygroundValues): FormatProps => {
  return (keys) =>
    keys
      .filter((key) => values[key] !== controls[key].defaultValue)
      .map((key) => {
        const value = values[key];

        if (value === true) return ` ${key}`;
        if (value === false) return ` ${key}={false}`;
        return ` ${key}="${value}"`;
      })
      .join('');
};

const indentLines = (lines: string[], spaces: number) => lines.map((line) => (line ? ' '.repeat(spaces) + line : line));

/*
 * 데모 컴포넌트 이름: 컴포넌트 이름이 파일 이름과 같으면 그대로 (예: InputOTP),
 * 다르면 파일 이름 기준 (예: ChartContainer → chart → Chart)
 */
const getDemoName = (component: string, importPath: string) => {
  const slug = importPath.split('/').pop() ?? component;
  const base =
    component.toLowerCase() === slug.replaceAll('-', '')
      ? component
      : slug.replace(/(^|-)(\w)/g, (_, __, char: string) => char.toUpperCase());

  return `${base}Demo`;
};

/*
 * Usage 코드를 `export const XxxDemo = () => { return (...); };` 형태로 통일
 * - 이미 컴포넌트 형태(`export const`)인 경우: `() => (` 즉시 반환이면 블록 형태로만 변경
 * - 아니면 첫 JSX 줄(들여쓰기 없이 <로 시작)부터 끝까지를 return으로 감싸고, 바로 위 주석은 함수 안으로 이동
 */
const wrapDemoComponent = (code: string, name: string) => {
  const lines = code.split('\n');
  const exportIndex = lines.findIndex((line) => /^export const \w+ = \(.*\) => [({]$/.test(line));

  if (exportIndex >= 0) {
    if (lines[exportIndex].endsWith('{')) return code;

    const endIndex = lines.lastIndexOf(');');
    return [
      ...lines.slice(0, exportIndex),
      lines[exportIndex].replace(/\($/, '{'),
      '  return (',
      ...indentLines(lines.slice(exportIndex + 1, endIndex), 2),
      '  );',
      '};',
      ...lines.slice(endIndex + 1),
    ].join('\n');
  }

  /* JSX 시작: 들여쓰기 없이 < 또는 JSX 주석({/* ... *\/})으로 시작하는 첫 줄 */
  const jsxIndex = lines.findIndex((line) => line.startsWith('<') || line.startsWith('{/*'));
  if (jsxIndex < 0) return code;

  /* JSX 바로 위의 주석 블록은 함수 안(return 위)으로 이동 */
  let bodyIndex = jsxIndex;
  if (lines[jsxIndex - 1]?.endsWith('*/')) {
    const commentStart = lines.slice(0, jsxIndex).findLastIndex((line) => line.startsWith('/*'));
    if (commentStart >= 0) bodyIndex = commentStart;
  }

  return [
    ...lines.slice(0, bodyIndex),
    `export const ${name} = () => {`,
    ...indentLines(lines.slice(bodyIndex, jsxIndex), 2),
    '  return (',
    ...indentLines(lines.slice(jsxIndex), 4),
    '  );',
    '};',
  ].join('\n');
};

const buildUsageCode = (playground: Playground, values: PlaygroundValues) => {
  const { component, importPath, controls, code } = playground;
  const formatProps = createFormatProps(controls, values);

  if (code) return code(values, formatProps);

  /* 기본 형태: children은 태그 사이의 내용, 나머지는 기본값과 다른 props만 표시 */
  const { children } = values;
  const attributes = formatProps(Object.keys(controls).filter((key) => key !== 'children'));
  const element = children ? `<${component}${attributes}>${children}</${component}>` : `<${component}${attributes} />`;

  return `import { ${component} } from '${importPath}';\n\n${element}`;
};

export const getUsageCode = (playground: Playground, values: PlaygroundValues) => {
  const code = buildUsageCode(playground, values);

  /* Components(ui)만 데모 컴포넌트 형태로 통일 (Layout은 children을 받는 별도 형태) */
  if (!playground.importPath.startsWith('@/components/ui/')) return code;

  return wrapDemoComponent(code, getDemoName(playground.component, playground.importPath));
};

/* Usage 코드의 데이터 배열에서 코드로 그대로 출력할 값 (예: 아이콘 컴포넌트 이름) */
export const raw = (code: string) => ({ raw: code });

type DataValue = string | number | boolean | ReturnType<typeof raw> | undefined;

/* 문자열은 작은따옴표로 감싸고, 작은따옴표가 들어 있으면 큰따옴표 사용 (Prettier 규칙과 동일) */
const formatDataValue = (value: Exclude<DataValue, undefined>) => {
  if (typeof value === 'object') return value.raw;
  if (typeof value !== 'string') return String(value);
  return value.includes("'") ? `"${value}"` : `'${value}'`;
};

/*
 * Usage 코드에 표시할 데이터 배열 선언 (객체 하나를 한 줄로 표시, undefined인 속성은 생략)
 * 예: formatDataArray('items', [{ value: 'a', disabled: true }]) → const items = [\n  { value: 'a', disabled: true },\n];
 */
export const formatDataArray = (name: string, items: Record<string, DataValue>[]) => [
  `const ${name} = [`,
  ...items.map((item) => {
    const fields = Object.entries(item).flatMap(([key, value]) =>
      value === undefined ? [] : [`${key}: ${formatDataValue(value)}`],
    );
    return `  { ${fields.join(', ')} },`;
  }),
  '];',
];
