import { definePlayground } from '@/lib/playground';
import { Input } from './input';

const TYPES = ['text', 'email', 'password', 'number', 'search', 'tel', 'url', 'file'] as const;

const PLACEHOLDER = '내용을 입력하세요';

/* defaultValue를 켰을 때 type별 처음 입력값 (file은 브라우저에서 기본값을 지정할 수 없어 제외) */
const DEFAULT_VALUES: Record<Exclude<(typeof TYPES)[number], 'file'>, string> = {
  text: '홍길동',
  email: 'user@example.com',
  password: 'password',
  number: '42',
  search: '검색어',
  tel: '010-1234-5678',
  url: 'https://example.com',
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Input',
  importPath: '@/components/ui/input',
  controls: {
    type: {
      type: 'select',
      options: TYPES,
      defaultValue: 'text',
    },
    /* 처음 입력값 (켜면 type별 예시 값) */
    defaultValue: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.type === 'file' },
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
  },

  /* type이 바뀌면 입력값 형식이 달라지고, defaultValue는 처음 렌더링될 때만 적용되므로 key로 다시 생성 */
  render: ({ type, defaultValue, ...props }) => (
    <Input
      key={`${type}-${defaultValue}`}
      type={type}
      className="max-w-sm"
      placeholder={PLACEHOLDER}
      defaultValue={defaultValue && type !== 'file' ? DEFAULT_VALUES[type] : undefined}
      {...props}
    />
  ),

  code: ({ type, defaultValue }, formatProps) => {
    /* placeholder는 사용 예시로 항상 표시 (file 타입은 placeholder가 표시되지 않으므로 제외) */
    const placeholderProp = type === 'file' ? '' : ` placeholder="${PLACEHOLDER}"`;
    const defaultValueProp = defaultValue && type !== 'file' ? ` defaultValue="${DEFAULT_VALUES[type]}"` : '';
    const props = `${formatProps(['type'])} className="max-w-sm"${placeholderProp}${defaultValueProp}${formatProps(['disabled', 'readOnly'])}${formatProps(['aria-invalid'])}`;

    return `import { Input } from '@/components/ui/input';\n\n<Input${props} />`;
  },
});
