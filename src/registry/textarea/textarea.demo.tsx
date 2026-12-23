import { definePlayground } from '@/lib/playground';
import { Textarea } from './textarea';

const PLACEHOLDER = '메시지를 입력하세요.';

/* defaultValue를 켰을 때 처음 입력값 */
const DEFAULT_VALUE = '문의드릴 내용이 있습니다.';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Textarea',
  importPath: '@/components/ui/textarea',
  controls: {
    /* 처음 입력값 (켜면 DEFAULT_VALUE) */
    defaultValue: {
      type: 'boolean',
      defaultValue: false,
    },
    disabled: {
      type: 'boolean',
      defaultValue: false,
    },
    readOnly: {
      type: 'boolean',
      defaultValue: false,
    },
    'aria-invalid': {
      type: 'boolean',
      defaultValue: false,
    },
  },

  /* defaultValue는 처음 렌더링될 때만 적용되므로 값이 바뀌면 key로 다시 생성 */
  render: ({ defaultValue, ...props }) => (
    <Textarea
      key={String(defaultValue)}
      className="max-w-sm"
      placeholder={PLACEHOLDER}
      defaultValue={defaultValue ? DEFAULT_VALUE : undefined}
      {...props}
    />
  ),

  code: ({ defaultValue }, formatProps) => {
    /* placeholder는 사용 예시로 항상 표시 */
    const props = ` className="max-w-sm" placeholder="${PLACEHOLDER}"${defaultValue ? ` defaultValue="${DEFAULT_VALUE}"` : ''}${formatProps(['disabled', 'readOnly', 'aria-invalid'])}`;

    return `import { Textarea } from '@/components/ui/textarea';\n\n<Textarea${props} />`;
  },
});
