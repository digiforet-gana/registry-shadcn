import { definePlayground } from '@/lib/playground';
import { Textarea } from './textarea';

const PLACEHOLDER = '메시지를 입력하세요.';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Textarea',
  importPath: '@/components/ui/textarea',
  controls: {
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

  render: (props) => <Textarea className="max-w-sm" placeholder={PLACEHOLDER} {...props} />,

  code: (_, formatProps) => {
    /* placeholder는 사용 예시로 항상 표시 */
    const props = ` className="max-w-sm" placeholder="${PLACEHOLDER}"${formatProps(['disabled', 'readOnly', 'aria-invalid'])}`;

    return `import { Textarea } from '@/components/ui/textarea';\n\n<Textarea${props} />`;
  },
});
