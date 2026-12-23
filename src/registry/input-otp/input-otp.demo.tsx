import { Fragment } from 'react';
import { REGEXP_ONLY_CHARS, REGEXP_ONLY_DIGITS, REGEXP_ONLY_DIGITS_AND_CHARS } from 'input-otp';
import { definePlayground } from '@/lib/playground';
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from './input-otp';

/* none은 pattern을 지정하지 않음 (기본값, 모든 문자 입력 가능) */
const PATTERNS = {
  none: undefined,
  digits: { value: REGEXP_ONLY_DIGITS, name: 'REGEXP_ONLY_DIGITS' },
  chars: { value: REGEXP_ONLY_CHARS, name: 'REGEXP_ONLY_CHARS' },
  alphanumeric: { value: REGEXP_ONLY_DIGITS_AND_CHARS, name: 'REGEXP_ONLY_DIGITS_AND_CHARS' },
};

/* defaultValue를 켰을 때 처음 입력값 (pattern에 맞는 문자를 자릿수만큼, 문자만 허용하면 영문 / 그 외는 숫자) */
const getDefaultValue = (pattern: keyof typeof PATTERNS, length: number) =>
  (pattern === 'chars' ? 'ABCDEFGH' : '12345678').slice(0, length);

/* separator를 켜면 칸을 절반씩 두 그룹으로 나눔 (사이에 InputOTPSeparator 표시), 끄면 한 그룹 */
const getGroups = (length: number, separator: boolean) => {
  const indexes = Array.from({ length }, (_, i) => i);
  return separator ? [indexes.slice(0, length / 2), indexes.slice(length / 2)] : [indexes];
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'InputOTP',
  importPath: '@/components/ui/input-otp',
  controls: {
    /* basic: InputOTP 패밀리의 props */
    /* 필수 prop이라 기본값이 없어 6으로 시작 */
    maxLength: { type: 'select', options: ['4', '6', '8'], defaultValue: '6' },
    pattern: {
      type: 'select',
      options: ['none', 'digits', 'chars', 'alphanumeric'],
      defaultValue: 'none',
    },
    /* 처음 입력값 (켜면 모든 칸을 채운 예시 값) */
    defaultValue: {
      type: 'boolean',
      defaultValue: false,
    },
    disabled: { type: 'boolean', defaultValue: false },
    'aria-invalid': {
      type: 'boolean',
      defaultValue: false,
    },

    /* separator: 칸 묶음 예시 */
    separator: {
      type: 'boolean',
      defaultValue: true,
      group: 'separator',
    },
  },

  render: ({ maxLength, pattern, defaultValue, disabled, 'aria-invalid': ariaInvalid, separator }) => {
    const length = Number(maxLength);

    /* 자릿수가 바뀌거나, 처음 입력값(defaultValue는 처음 렌더링될 때만 적용)이 바뀌면 key로 다시 생성 */
    return (
      <InputOTP
        key={`${maxLength}-${defaultValue}-${defaultValue ? pattern : ''}`}
        maxLength={length}
        pattern={PATTERNS[pattern]?.value}
        defaultValue={defaultValue ? getDefaultValue(pattern, length) : undefined}
        disabled={disabled}
      >
        {getGroups(length, separator).map((group, index) => (
          <Fragment key={index}>
            {index > 0 && <InputOTPSeparator />}
            <InputOTPGroup>
              {group.map((slot) => (
                <InputOTPSlot key={slot} index={slot} aria-invalid={ariaInvalid || undefined} />
              ))}
            </InputOTPGroup>
          </Fragment>
        ))}
      </InputOTP>
    );
  },

  code: ({ maxLength, pattern, defaultValue, disabled, 'aria-invalid': ariaInvalid, separator }) => {
    const length = Number(maxLength);
    const name = PATTERNS[pattern]?.name;
    const groups = getGroups(length, separator).flatMap((group, index) => [
      ...(index > 0 ? ['  <InputOTPSeparator />'] : []),
      '  <InputOTPGroup>',
      ...group.map((slot) => `    <InputOTPSlot index={${slot}}${ariaInvalid ? ' aria-invalid' : ''} />`),
      '  </InputOTPGroup>',
    ]);

    return [
      ...(name ? [`import { ${name} } from 'input-otp';`] : []),
      `import { InputOTP, InputOTPGroup,${separator ? ' InputOTPSeparator,' : ''} InputOTPSlot } from '@/components/ui/input-otp';`,
      '',
      `<InputOTP maxLength={${length}}${name ? ` pattern={${name}}` : ''}${defaultValue ? ` defaultValue="${getDefaultValue(pattern, length)}"` : ''}${disabled ? ' disabled' : ''}>`,
      ...groups,
      '</InputOTP>',
    ].join('\n');
  },
});
