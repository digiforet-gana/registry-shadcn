import { ArrowRightIcon, SearchIcon } from 'lucide-react';
import { definePlayground } from '@/lib/playground';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from './input-group';

const PLACEHOLDER = '검색어를 입력하세요...';
const RESULT_TEXT = '결과 12개';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'InputGroup',
  importPath: '@/components/ui/input-group',
  controls: {
    /* basic: InputGroup 패밀리의 props */
    /* 앞뒤 요소의 위치 (InputGroupAddon의 align, 앞쪽은 -start / 뒤쪽은 -end), textarea는 항상 block */
    addonAlign: {
      type: 'select',
      options: ['inline', 'block'],
      defaultValue: 'inline',
      disabled: {
        when: (values) =>
          values.control === 'textarea' || (values.icon !== true && values.text !== true && values.button !== true),
      },
    },
    buttonVariant: {
      type: 'select',
      options: ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'],
      defaultValue: 'ghost',
      disabled: { when: (values) => values.button !== true },
    },
    buttonSize: {
      type: 'select',
      options: ['xs', 'sm', 'icon-xs', 'icon-sm'],
      defaultValue: 'xs',
      disabled: { when: (values) => values.button !== true },
    },
    disabled: { type: 'boolean', defaultValue: false },
    'aria-invalid': {
      type: 'boolean',
      defaultValue: false,
    },

    /* control: 입력 요소 */
    control: {
      type: 'select',
      options: ['input', 'textarea'],
      defaultValue: 'input',
      group: 'control',
    },

    /* addon: 입력 앞뒤에 붙이는 예시 구성 (InputGroupAddon) */
    icon: { type: 'boolean', defaultValue: true, group: 'addon' },
    text: {
      type: 'boolean',
      defaultValue: true,
      group: 'addon',
    },
    button: {
      type: 'boolean',
      defaultValue: true,
      group: 'addon',
    },
  },

  render: ({
    control,
    addonAlign,
    buttonVariant,
    buttonSize,
    disabled,
    'aria-invalid': ariaInvalid,
    icon,
    text,
    button,
  }) => {
    const isTextarea = control === 'textarea';
    const align = isTextarea ? 'block' : addonAlign;
    const isIconButton = buttonSize.startsWith('icon');
    const Control = isTextarea ? InputGroupTextarea : InputGroupInput;
    /* 아래 줄(block-end)에 배치하면 텍스트는 왼쪽, 버튼은 오른쪽 끝에 배치 */
    const buttonClassName = align === 'block' ? 'ml-auto' : undefined;

    return (
      <InputGroup className="max-w-sm">
        <Control placeholder={PLACEHOLDER} disabled={disabled} aria-invalid={ariaInvalid || undefined} />
        {/* 앞쪽 아이콘 (inline이면 왼쪽, block이면 위쪽) */}
        {icon && (
          <InputGroupAddon align={`${align}-start`}>
            <SearchIcon />
          </InputGroupAddon>
        )}
        {/* 뒤쪽 텍스트 + 버튼 (inline이면 오른쪽, block이면 아래쪽) */}
        {(text || button) && (
          <InputGroupAddon align={`${align}-end`}>
            {text && <InputGroupText>{RESULT_TEXT}</InputGroupText>}
            {/* icon 계열 size는 아이콘만 표시하고, 텍스트는 접근성을 위한 aria-label로 사용 */}
            {button &&
              (isIconButton ? (
                <InputGroupButton
                  variant={buttonVariant}
                  size={buttonSize}
                  className={buttonClassName}
                  disabled={disabled}
                  aria-label="검색"
                  onClick={() => {}}
                >
                  <ArrowRightIcon />
                </InputGroupButton>
              ) : (
                <InputGroupButton
                  variant={buttonVariant}
                  size={buttonSize}
                  className={buttonClassName}
                  disabled={disabled}
                  onClick={() => {}}
                >
                  검색
                </InputGroupButton>
              ))}
          </InputGroupAddon>
        )}
      </InputGroup>
    );
  },

  code: ({
    control,
    addonAlign,
    buttonVariant,
    buttonSize,
    disabled,
    'aria-invalid': ariaInvalid,
    icon,
    text,
    button,
  }) => {
    const isTextarea = control === 'textarea';
    const align = isTextarea ? 'block' : addonAlign;
    const isIconButton = buttonSize.startsWith('icon');
    const controlName = isTextarea ? 'InputGroupTextarea' : 'InputGroupInput';
    const icons = [...(button && isIconButton ? ['ArrowRightIcon'] : []), ...(icon ? ['SearchIcon'] : [])];
    /* InputGroupButton의 variant 기본값은 ghost, size 기본값은 xs */
    const buttonProps = `${buttonVariant === 'ghost' ? '' : ` variant="${buttonVariant}"`}${buttonSize === 'xs' ? '' : ` size="${buttonSize}"`}${align === 'block' ? ' className="ml-auto"' : ''}${disabled ? ' disabled' : ''}`;
    const hasEnd = text || button;
    const components = [
      'InputGroup',
      ...(icon || hasEnd ? ['InputGroupAddon'] : []),
      ...(button ? ['InputGroupButton'] : []),
      controlName,
      ...(text ? ['InputGroupText'] : []),
    ];
    /* 클릭 이벤트 연결 위치를 보여주기 위해 onClick은 항상 표시 */
    const buttonLines = !button
      ? []
      : isIconButton
        ? [
            `<InputGroupButton${buttonProps} aria-label="검색" onClick={() => {}}>`,
            '  <ArrowRightIcon />',
            '</InputGroupButton>',
          ]
        : [`<InputGroupButton${buttonProps} onClick={() => {}}>검색</InputGroupButton>`];

    return [
      ...(icons.length ? [`import { ${icons.join(', ')} } from 'lucide-react';`] : []),
      `import { ${components.join(', ')} } from '@/components/ui/input-group';`,
      '',
      '<InputGroup className="max-w-sm">',
      `  <${controlName} placeholder="${PLACEHOLDER}"${disabled ? ' disabled' : ''}${ariaInvalid ? ' aria-invalid' : ''} />`,
      ...(icon ? [`  <InputGroupAddon align="${align}-start">`, '    <SearchIcon />', '  </InputGroupAddon>'] : []),
      ...(hasEnd
        ? [
            `  <InputGroupAddon align="${align}-end">`,
            ...(text ? [`    <InputGroupText>${RESULT_TEXT}</InputGroupText>`] : []),
            ...buttonLines.map((line) => `    ${line}`),
            '  </InputGroupAddon>',
          ]
        : []),
      '</InputGroup>',
    ].join('\n');
  },
});
