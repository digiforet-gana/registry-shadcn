import { Fragment } from 'react';
import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from './button-group';

const LABELS = ['보관', '신고', '다시 알림'];

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'ButtonGroup',
  importPath: '@/components/ui/button-group',
  controls: {
    /* basic: ButtonGroup 자체의 props */
    orientation: {
      type: 'select',
      options: ['horizontal', 'vertical'],
      defaultValue: 'horizontal',
    },

    /* text: 맨 앞에 버튼이 아닌 텍스트 영역 (ButtonGroupText) */
    text: {
      type: 'boolean',
      defaultValue: false,
      group: 'text',
    },
    /* separator: 버튼 사이 구분선 (ButtonGroupSeparator, 테두리가 없는 secondary / default 버튼에서 경계 표시용) */
    separator: {
      type: 'boolean',
      defaultValue: false,
      group: 'separator',
    },
  },

  render: ({ orientation, text, separator }) => (
    <ButtonGroup orientation={orientation}>
      {text && <ButtonGroupText>메일</ButtonGroupText>}
      {LABELS.map((label, index) => (
        <Fragment key={label}>
          {separator && index > 0 && (
            <ButtonGroupSeparator orientation={orientation === 'vertical' ? 'horizontal' : 'vertical'} />
          )}
          <Button variant="secondary" onClick={() => {}}>
            {label}
          </Button>
        </Fragment>
      ))}
    </ButtonGroup>
  ),

  code: ({ orientation, text, separator }, formatProps) => {
    /* 세로 그룹이면 구분선은 가로 방향 */
    const separatorLine =
      orientation === 'vertical' ? '  <ButtonGroupSeparator orientation="horizontal" />' : '  <ButtonGroupSeparator />';
    const items = LABELS.flatMap((label, index) => [
      ...(separator && index > 0 ? [separatorLine] : []),
      `  <Button variant="secondary" onClick={() => {}}>${label}</Button>`,
    ]);
    const components = [
      'ButtonGroup',
      ...(separator ? ['ButtonGroupSeparator'] : []),
      ...(text ? ['ButtonGroupText'] : []),
    ];

    return [
      `import { Button } from '@/components/ui/button';`,
      `import { ${components.join(', ')} } from '@/components/ui/button-group';`,
      '',
      `<ButtonGroup${formatProps(['orientation'])}>`,
      ...(text ? ['  <ButtonGroupText>메일</ButtonGroupText>'] : []),
      ...items,
      '</ButtonGroup>',
    ].join('\n');
  },
});
