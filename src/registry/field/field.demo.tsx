import { definePlayground } from '@/lib/playground';
import { Checkbox } from '../checkbox/checkbox';
import { Input } from '../input/input';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from './field';

const LABEL = '사용자 이름';
const DESCRIPTION = '계정에서 사용할 고유한 사용자 이름을 정하세요.';
const ERROR = '이미 사용 중인 사용자 이름입니다.';
const LEGEND = '프로필';
const SEPARATOR_TEXT = '알림';
const CHOICE_TITLE = '뉴스레터 구독';
const CHOICE_DESCRIPTION = '새 기능과 업데이트 소식을 이메일로 받습니다.';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Field',
  importPath: '@/components/ui/field',
  controls: {
    /* basic: Field 패밀리의 props */
    orientation: {
      type: 'select',
      options: ['vertical', 'horizontal', 'responsive'],
      defaultValue: 'vertical',
    },
    legendVariant: {
      type: 'select',
      options: ['legend', 'label'],
      defaultValue: 'legend',
      disabled: { when: (values) => values.legend !== true },
    },
    disabled: {
      type: 'boolean',
      defaultValue: false,
    },
    invalid: {
      type: 'boolean',
      defaultValue: false,
    },

    /* content: 필드 주변에 넣는 예시 구성 (레이블과 입력은 항상 표시) */
    legend: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    description: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    choice: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    /* 필드 사이 구분선 (FieldSeparator, 선택 카드 위에 표시) */
    separator: {
      type: 'boolean',
      defaultValue: false,
      group: 'content',
      disabled: { when: (values) => values.choice !== true },
    },
    /* 구분선 가운데 글자 (FieldSeparator의 children, 끄면 선만 표시) */
    separatorText: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
      disabled: { when: (values) => values.choice !== true || values.separator !== true },
    },
  },

  render: ({
    orientation,
    invalid,
    disabled,
    legendVariant,
    legend,
    description,
    choice,
    separator,
    separatorText,
  }) => {
    const fieldLabel = <FieldLabel htmlFor="field-username">{LABEL}</FieldLabel>;
    const input = <Input id="field-username" placeholder="shadcn" aria-invalid={invalid} disabled={disabled} />;
    const extras = (
      <>
        {description && <FieldDescription>{DESCRIPTION}</FieldDescription>}
        {invalid && <FieldError>{ERROR}</FieldError>}
      </>
    );
    const group = (
      <FieldGroup className="max-w-lg">
        <Field orientation={orientation} data-invalid={invalid || undefined} data-disabled={disabled || undefined}>
          {/* 세로 배치는 레이블 → 입력 → 설명 순서, 가로 배치는 레이블 + 설명(FieldContent)을 입력 왼쪽에 배치 */}
          {orientation === 'vertical' ? (
            <>
              {fieldLabel}
              {input}
              {extras}
            </>
          ) : (
            <>
              <FieldContent>
                {fieldLabel}
                {extras}
              </FieldContent>
              {input}
            </>
          )}
        </Field>
        {choice && separator && <FieldSeparator>{separatorText && SEPARATOR_TEXT}</FieldSeparator>}
        {/* 선택 카드: FieldLabel 안에 Field를 넣으면 카드 형태, 제목은 FieldTitle로 표시 */}
        {choice && (
          <FieldLabel htmlFor="field-newsletter">
            <Field orientation="horizontal">
              <Checkbox id="field-newsletter" />
              <FieldContent>
                <FieldTitle>{CHOICE_TITLE}</FieldTitle>
                <FieldDescription>{CHOICE_DESCRIPTION}</FieldDescription>
              </FieldContent>
            </Field>
          </FieldLabel>
        )}
      </FieldGroup>
    );

    /* legend를 켜면 FieldSet으로 감싸고 제목(FieldLegend) 표시 */
    return legend ? (
      <FieldSet className="w-full max-w-lg">
        <FieldLegend variant={legendVariant}>{LEGEND}</FieldLegend>
        {group}
      </FieldSet>
    ) : (
      <div className="w-full max-w-lg">{group}</div>
    );
  },

  code: ({ orientation, invalid, disabled, legend, description, choice, separator, separatorText }, formatProps) => {
    const isVertical = orientation === 'vertical';
    const components = [
      'Field',
      ...(!isVertical || choice ? ['FieldContent'] : []),
      ...(description || choice ? ['FieldDescription'] : []),
      ...(invalid ? ['FieldError'] : []),
      'FieldGroup',
      'FieldLabel',
      ...(legend ? ['FieldLegend'] : []),
      ...(choice && separator ? ['FieldSeparator'] : []),
      ...(legend ? ['FieldSet'] : []),
      ...(choice ? ['FieldTitle'] : []),
    ];
    const fieldAttrs = `${formatProps(['orientation'])}${invalid ? ' data-invalid' : ''}${disabled ? ' data-disabled' : ''}`;
    const labelLine = `<FieldLabel htmlFor="username">${LABEL}</FieldLabel>`;
    const inputLine = `<Input id="username" placeholder="shadcn"${invalid ? ' aria-invalid' : ''}${disabled ? ' disabled' : ''} />`;
    const extras = [
      ...(description ? [`<FieldDescription>${DESCRIPTION}</FieldDescription>`] : []),
      ...(invalid ? [`<FieldError>${ERROR}</FieldError>`] : []),
    ];
    const body = isVertical
      ? [labelLine, inputLine, ...extras].map((line) => `    ${line}`)
      : [
          '    <FieldContent>',
          ...[labelLine, ...extras].map((line) => `      ${line}`),
          '    </FieldContent>',
          `    ${inputLine}`,
        ];
    const group = [
      '<FieldGroup className="max-w-lg">',
      `  <Field${fieldAttrs}>`,
      ...body,
      '  </Field>',
      ...(choice && separator
        ? [separatorText ? `  <FieldSeparator>${SEPARATOR_TEXT}</FieldSeparator>` : '  <FieldSeparator />']
        : []),
      ...(choice
        ? [
            '  <FieldLabel htmlFor="newsletter">',
            '    <Field orientation="horizontal">',
            '      <Checkbox id="newsletter" />',
            '      <FieldContent>',
            `        <FieldTitle>${CHOICE_TITLE}</FieldTitle>`,
            `        <FieldDescription>${CHOICE_DESCRIPTION}</FieldDescription>`,
            '      </FieldContent>',
            '    </Field>',
            '  </FieldLabel>',
          ]
        : []),
      '</FieldGroup>',
    ];

    return [
      `import { ${components.join(', ')} } from '@/components/ui/field';`,
      ...(choice ? [`import { Checkbox } from '@/components/ui/checkbox';`] : []),
      `import { Input } from '@/components/ui/input';`,
      '',
      ...(legend
        ? [
            '<FieldSet className="w-full max-w-lg">',
            `  <FieldLegend${formatProps(['legendVariant']).replace('legendVariant', 'variant')}>${LEGEND}</FieldLegend>`,
            ...group.map((line) => `  ${line}`),
            '</FieldSet>',
          ]
        : group),
    ].join('\n');
  },
});
