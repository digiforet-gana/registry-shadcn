import { definePlayground } from '@/lib/playground';
import { Badge } from '../badge/badge';
import { Button } from '../button/button';
import { Spinner } from './spinner';

const TEXT = '불러오는 중...';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Spinner',
  importPath: '@/components/ui/spinner',
  controls: {
    /* basic: Spinner에 전달하는 속성 (버튼 / 배지 안에서 글자 기준 위치를 정하는 data-icon) */
    'data-icon': {
      type: 'select',
      options: ['inline-start', 'inline-end'],
      defaultValue: 'inline-start',
      disabled: { when: (values) => values.example === 'standalone' },
    },

    /* example: 스피너를 넣을 위치 */
    example: {
      type: 'select',
      options: ['standalone', 'button', 'badge'],
      defaultValue: 'standalone',
      group: 'example',
    },
  },

  render: ({ example, 'data-icon': dataIcon }) => {
    const spinner = <Spinner data-icon={dataIcon} />;
    const content = (
      <>
        {dataIcon === 'inline-start' && spinner}
        {TEXT}
        {dataIcon === 'inline-end' && spinner}
      </>
    );

    if (example === 'button') {
      return (
        <Button disabled size="sm">
          {content}
        </Button>
      );
    }
    if (example === 'badge') return <Badge>{content}</Badge>;
    return <Spinner />;
  },

  code: ({ example, 'data-icon': dataIcon }) => {
    const imports = [
      ...(example === 'badge' ? [`import { Badge } from '@/components/ui/badge';`] : []),
      ...(example === 'button' ? [`import { Button } from '@/components/ui/button';`] : []),
      `import { Spinner } from '@/components/ui/spinner';`,
    ];
    /* 버튼, 배지 예시는 감싸는 요소의 여는 / 닫는 태그 */
    const parent = {
      standalone: null,
      button: { open: '<Button disabled size="sm">', close: '</Button>' },
      badge: { open: '<Badge>', close: '</Badge>' },
    }[example];
    /* data-icon에 따라 스피너를 텍스트 앞 / 뒤에 배치 */
    const spinnerLine = `  <Spinner data-icon="${dataIcon}" />`;
    const content = dataIcon === 'inline-start' ? [spinnerLine, `  ${TEXT}`] : [`  ${TEXT}`, spinnerLine];

    const element = parent ? [parent.open, ...content, parent.close] : ['<Spinner />'];

    return [...imports, '', ...element].join('\n');
  },
});
