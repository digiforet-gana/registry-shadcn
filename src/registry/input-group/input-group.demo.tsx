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

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'InputGroup',
  importPath: '@/components/ui/input-group',
  controls: {
    /* 입력 요소 (textarea면 앞뒤 요소가 위 / 아래에 배치) */
    control: { type: 'select', options: ['input', 'textarea'], defaultValue: 'input' },
    /* 앞쪽 요소 (InputGroupAddon align="inline-start" / "block-start") */
    start: { type: 'select', options: ['none', 'icon', 'text'], defaultValue: 'icon' },
    /* 뒤쪽 요소 (InputGroupAddon align="inline-end" / "block-end") */
    end: { type: 'select', options: ['none', 'text', 'button'], defaultValue: 'button' },
    /* end가 button일 때 InputGroupButton의 variant (컴포넌트 기본값은 ghost, 예시는 secondary로 시작) */
    buttonVariant: {
      type: 'select',
      options: ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'],
      defaultValue: 'secondary',
    },
    /* end가 button일 때 InputGroupButton의 size (icon 계열은 아이콘만 표시) */
    buttonSize: { type: 'select', options: ['xs', 'sm', 'icon-xs', 'icon-sm'], defaultValue: 'xs' },
    placeholder: { type: 'text', defaultValue: 'Search...' },
    disabled: { type: 'boolean', defaultValue: false },
    /* 폼 검증 실패 등 오류 상태 표시 */
    'aria-invalid': { type: 'boolean', defaultValue: false },
  },

  render: ({ control, start, end, buttonVariant, buttonSize, placeholder, disabled, 'aria-invalid': ariaInvalid }) => {
    const isTextarea = control === 'textarea';
    const isIconButton = buttonSize.startsWith('icon');
    const Control = isTextarea ? InputGroupTextarea : InputGroupInput;

    return (
      <InputGroup className="max-w-sm">
        <Control placeholder={placeholder} disabled={disabled} aria-invalid={ariaInvalid || undefined} />
        {start !== 'none' && (
          <InputGroupAddon align={isTextarea ? 'block-start' : 'inline-start'}>
            {start === 'icon' ? <SearchIcon /> : <InputGroupText>https://</InputGroupText>}
          </InputGroupAddon>
        )}
        {end !== 'none' && (
          <InputGroupAddon align={isTextarea ? 'block-end' : 'inline-end'}>
            {end === 'text' && <InputGroupText>.com</InputGroupText>}
            {/* icon 계열 size는 아이콘만 표시하고, 텍스트는 접근성을 위한 aria-label로 사용 */}
            {end === 'button' &&
              (isIconButton ? (
                <InputGroupButton variant={buttonVariant} size={buttonSize} aria-label="Search" onClick={() => {}}>
                  <ArrowRightIcon />
                </InputGroupButton>
              ) : (
                <InputGroupButton variant={buttonVariant} size={buttonSize} onClick={() => {}}>
                  Search
                </InputGroupButton>
              ))}
          </InputGroupAddon>
        )}
      </InputGroup>
    );
  },

  code: ({ control, start, end, buttonVariant, buttonSize, placeholder, disabled, 'aria-invalid': ariaInvalid }) => {
    const isTextarea = control === 'textarea';
    const isIconButton = end === 'button' && buttonSize.startsWith('icon');
    const controlName = isTextarea ? 'InputGroupTextarea' : 'InputGroupInput';
    const icons = [...(isIconButton ? ['ArrowRightIcon'] : []), ...(start === 'icon' ? ['SearchIcon'] : [])];
    /* InputGroupButton의 variant 기본값은 ghost, size 기본값은 xs */
    const buttonProps = `${buttonVariant === 'ghost' ? '' : ` variant="${buttonVariant}"`}${buttonSize === 'xs' ? '' : ` size="${buttonSize}"`}`;
    const components = [
      'InputGroup',
      ...(start !== 'none' || end !== 'none' ? ['InputGroupAddon'] : []),
      ...(end === 'button' ? ['InputGroupButton'] : []),
      ...(isTextarea ? [] : ['InputGroupInput']),
      ...(start === 'text' || end === 'text' ? ['InputGroupText'] : []),
      ...(isTextarea ? ['InputGroupTextarea'] : []),
    ];
    const startContent = { none: [], icon: ['<SearchIcon />'], text: ['<InputGroupText>https://</InputGroupText>'] }[
      start
    ];
    /* 클릭 이벤트 연결 위치를 보여주기 위해 onClick은 항상 표시 */
    const endContent = {
      none: [],
      text: ['<InputGroupText>.com</InputGroupText>'],
      button: isIconButton
        ? [
            `<InputGroupButton${buttonProps} aria-label="Search" onClick={() => {}}>`,
            '  <ArrowRightIcon />',
            '</InputGroupButton>',
          ]
        : [`<InputGroupButton${buttonProps} onClick={() => {}}>Search</InputGroupButton>`],
    }[end];
    const addon = (align: string, content: string[]) =>
      content.length > 0
        ? [`  <InputGroupAddon align="${align}">`, ...content.map((line) => `    ${line}`), '  </InputGroupAddon>']
        : [];

    return [
      ...(icons.length > 0 ? [`import { ${icons.join(', ')} } from 'lucide-react';`] : []),
      `import { ${components.join(', ')} } from '@/components/ui/input-group';`,
      '',
      '<InputGroup className="max-w-sm">',
      `  <${controlName} placeholder="${placeholder}"${disabled ? ' disabled' : ''}${ariaInvalid ? ' aria-invalid' : ''} />`,
      ...addon(isTextarea ? 'block-start' : 'inline-start', startContent),
      ...addon(isTextarea ? 'block-end' : 'inline-end', endContent),
      '</InputGroup>',
    ].join('\n');
  },
});
