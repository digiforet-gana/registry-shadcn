import { definePlayground } from '@/lib/playground';
import { Input } from './input';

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
    placeholder: { type: 'text', defaultValue: 'Placeholder' },
    /* 초기 입력값 (file 타입은 초기값을 지정할 수 없으므로 적용하지 않음) */
    defaultValue: { type: 'text', defaultValue: '' },
    disabled: { type: 'boolean', defaultValue: false },
    /* 값은 표시되지만 수정할 수 없는 읽기 전용 상태 (disabled와 달리 포커스 / 폼 전송 가능) */
    readOnly: { type: 'boolean', defaultValue: false },
    /* 폼 전송 시 필수 입력 검사 */
    required: { type: 'boolean', defaultValue: false },
    /* 폼 검증 실패 등 오류 상태 표시 */
    'aria-invalid': { type: 'boolean', defaultValue: false },
  },

  render: ({ type, defaultValue, ...props }) => {
    const initialValue = type === 'file' ? undefined : defaultValue || undefined;

    /* type이 바뀌면 입력값 형식이 달라지고, defaultValue는 처음 렌더링될 때만 적용되므로 key로 다시 생성 */
    return (
      <Input key={`${type}-${initialValue}`} type={type} className="max-w-sm" defaultValue={initialValue} {...props} />
    );
  },

  code: ({ type, placeholder }, formatProps) => {
    /* placeholder는 기본값이어도 사용 예시로 항상 표시 (file 타입은 placeholder가 표시되지 않으므로 제외) */
    const placeholderProp = type === 'file' ? '' : ` placeholder="${placeholder}"`;
    const defaultValueProp = type === 'file' ? '' : formatProps(['defaultValue']);
    const props = `${formatProps(['type'])} className="max-w-sm"${placeholderProp}${defaultValueProp}${formatProps(['disabled', 'readOnly', 'required', 'aria-invalid'])}`;

    return `import { Input } from '@/components/ui/input';\n\n<Input${props} />`;
  },
});
