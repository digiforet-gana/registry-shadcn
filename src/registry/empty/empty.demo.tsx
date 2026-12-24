import { ArrowUpRightIcon, FolderCodeIcon } from 'lucide-react';
import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from './empty';

const TITLE = '아직 프로젝트가 없습니다';
const DESCRIPTION = '아직 만든 프로젝트가 없습니다. 첫 프로젝트를 만들어 시작해 보세요.';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Empty',
  importPath: '@/components/ui/empty',
  controls: {
    /* basic: Empty 패밀리의 props */
    mediaVariant: {
      type: 'select',
      options: ['default', 'icon'],
      defaultValue: 'default',
      disabled: { when: (values) => values.media !== true },
    },

    /* content: 빈 상태 안에 넣는 예시 구성 */
    media: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    title: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    description: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    actions: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    link: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
  },

  render: ({ mediaVariant, media, title, description, actions, link }) => (
    /* 빈 영역의 범위가 보이도록 점선 테두리 표시 (className 예시) */
    <Empty className="border">
      {(media || title || description) && (
        <EmptyHeader>
          {media && (
            <EmptyMedia variant={mediaVariant}>
              <FolderCodeIcon />
            </EmptyMedia>
          )}
          {title && <EmptyTitle>{TITLE}</EmptyTitle>}
          {description && <EmptyDescription>{DESCRIPTION}</EmptyDescription>}
        </EmptyHeader>
      )}
      {actions && (
        <EmptyContent>
          <div className="flex gap-2">
            <Button onClick={() => {}}>프로젝트 만들기</Button>
            <Button variant="outline" onClick={() => {}}>
              프로젝트 가져오기
            </Button>
          </div>
        </EmptyContent>
      )}
      {link && (
        <Button variant="link" asChild className="text-muted-foreground" size="sm">
          <a href="#" onClick={(event) => event.preventDefault()}>
            자세히 알아보기 <ArrowUpRightIcon />
          </a>
        </Button>
      )}
    </Empty>
  ),

  code: ({ mediaVariant, media, title, description, actions, link }) => {
    const hasHeader = media || title || description;
    const icons = [...(link ? ['ArrowUpRightIcon'] : []), ...(media ? ['FolderCodeIcon'] : [])];
    const components = [
      'Empty',
      ...(actions ? ['EmptyContent'] : []),
      ...(description ? ['EmptyDescription'] : []),
      ...(hasHeader ? ['EmptyHeader'] : []),
      ...(media ? ['EmptyMedia'] : []),
      ...(title ? ['EmptyTitle'] : []),
    ];

    return [
      ...(icons.length ? [`import { ${icons.join(', ')} } from 'lucide-react';`] : []),
      ...(actions || link ? [`import { Button } from '@/components/ui/button';`] : []),
      `import { ${components.join(', ')} } from '@/components/ui/empty';`,
      '',
      '<Empty className="border">',
      ...(hasHeader ? ['  <EmptyHeader>'] : []),
      /* EmptyMedia의 variant 기본값은 default */
      ...(media
        ? [
            `    <EmptyMedia${mediaVariant === 'default' ? '' : ` variant="${mediaVariant}"`}>`,
            '      <FolderCodeIcon />',
            '    </EmptyMedia>',
          ]
        : []),
      ...(title ? [`    <EmptyTitle>${TITLE}</EmptyTitle>`] : []),
      ...(description ? [`    <EmptyDescription>${DESCRIPTION}</EmptyDescription>`] : []),
      ...(hasHeader ? ['  </EmptyHeader>'] : []),
      ...(actions
        ? [
            '  <EmptyContent>',
            '    <div className="flex gap-2">',
            '      <Button onClick={() => {}}>프로젝트 만들기</Button>',
            '      <Button variant="outline" onClick={() => {}}>프로젝트 가져오기</Button>',
            '    </div>',
            '  </EmptyContent>',
          ]
        : []),
      ...(link
        ? [
            '  <Button variant="link" asChild className="text-muted-foreground" size="sm">',
            '    <a href="#" onClick={(event) => event.preventDefault()}>',
            '      자세히 알아보기 <ArrowUpRightIcon />',
            '    </a>',
            '  </Button>',
          ]
        : []),
      '</Empty>',
    ].join('\n');
  },
});
