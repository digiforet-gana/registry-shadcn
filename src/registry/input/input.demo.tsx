import { definePlayground } from '@/lib/playground';
import { Input } from './input';

const PLACEHOLDER = '내용을 입력하세요';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Input',
  importPath: '@/components/ui/input',
  controls: {
    type: {
      type: 'select',
      options: ['text', 'email', 'password', 'number', 'search', 'tel', 'url', 'file'],
      defaultValue: 'text',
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

  /* type이 바뀌면 입력값 형식이 달라지므로 key로 다시 생성 */
  render: ({ type, ...props }) => (
    <Input key={type} type={type} className="max-w-sm" placeholder={PLACEHOLDER} {...props} />
  ),

  code: ({ type }, formatProps) => {
    /* placeholder는 사용 예시로 항상 표시 (file 타입은 placeholder가 표시되지 않으므로 제외) */
    const placeholderProp = type === 'file' ? '' : ` placeholder="${PLACEHOLDER}"`;
    const props = `${formatProps(['type'])} className="max-w-sm"${placeholderProp}${formatProps(['disabled', 'readOnly'])}${formatProps(['aria-invalid'])}`;

    return `import { Input } from '@/components/ui/input';\n\n<Input${props} />`;
  },
});
