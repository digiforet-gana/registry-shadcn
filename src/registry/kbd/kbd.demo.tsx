import { Fragment } from 'react';
import { definePlayground, toTagValues } from '@/lib/playground';
import { Kbd, KbdGroup } from './kbd';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Kbd',
  importPath: '@/components/ui/kbd',
  controls: {
    /* keys: 예시로 표시할 키 구성 (Kbd / KbdGroup 자체에는 설정할 props가 없음) */
    keys: {
      type: 'tags',
      defaultValue: 'Ctrl B',
      group: 'keys',
    },
    plus: {
      type: 'boolean',
      defaultValue: true,
      group: 'keys',
      disabled: {
        when: (values) => toTagValues(values.keys as string).length < 2,
      },
    },
  },

  render: ({ keys, plus }) => {
    const list = toTagValues(keys);
    if (list.length === 1) return <Kbd>{list[0]}</Kbd>;

    return (
      <KbdGroup>
        {list.map((key, index) => (
          <Fragment key={key}>
            {plus && index > 0 && <span>+</span>}
            <Kbd>{key}</Kbd>
          </Fragment>
        ))}
      </KbdGroup>
    );
  },

  code: ({ keys, plus }) => {
    const list = toTagValues(keys);
    /* 키가 1개일 때만 Kbd 단독, 그 외(0개 포함)는 미리보기와 같이 KbdGroup으로 묶음 */
    const isGroup = list.length !== 1;
    const items = list.flatMap((key, index) => [
      ...(plus && index > 0 ? ['  <span>+</span>'] : []),
      `  <Kbd>${key}</Kbd>`,
    ]);

    return [
      `import { ${isGroup ? 'Kbd, KbdGroup' : 'Kbd'} } from '@/components/ui/kbd';`,
      '',
      ...(!isGroup
        ? [`<Kbd>${list[0]}</Kbd>`]
        : items.length
          ? ['<KbdGroup>', ...items, '</KbdGroup>']
          : ['<KbdGroup />']),
    ].join('\n');
  },
});
