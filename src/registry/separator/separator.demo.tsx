import { definePlayground } from '@/lib/playground';
import { Separator } from './separator';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Separator',
  importPath: '@/components/ui/separator',
  controls: {
    orientation: { type: 'select', options: ['horizontal', 'vertical'], defaultValue: 'horizontal' },
    /*
     * 장식용 구분선 여부 (true: 화면 낭독기가 무시, false: role="separator"로 읽힘)
     * shadcn Separator는 기본값이 true
     */
    decorative: { type: 'boolean', defaultValue: true },
  },

  /* 구분선만으로는 확인이 어려우므로 방향에 맞게 앞뒤 콘텐츠와 함께 표시 */
  render: ({ orientation, decorative }) => {
    if (orientation === 'vertical') {
      return (
        <div className="flex h-5 items-center gap-4 text-sm">
          <span>Blog</span>
          <Separator orientation="vertical" decorative={decorative} />
          <span>Docs</span>
          <Separator orientation="vertical" decorative={decorative} />
          <span>Source</span>
        </div>
      );
    }

    return (
      <div className="flex w-full max-w-sm flex-col gap-4 text-sm">
        <span>Content Above</span>
        <Separator decorative={decorative} />
        <span>Content Below</span>
      </div>
    );
  },

  code: ({ orientation }, formatProps) => {
    const importCode = `import { Separator } from '@/components/ui/separator';`;
    const separator = `<Separator${formatProps(['orientation', 'decorative'])} />`;

    if (orientation === 'vertical') {
      return [
        importCode,
        '',
        '<div className="flex h-5 items-center gap-4 text-sm">',
        '  <span>Blog</span>',
        `  ${separator}`,
        '  <span>Docs</span>',
        `  ${separator}`,
        '  <span>Source</span>',
        '</div>',
      ].join('\n');
    }

    return [
      importCode,
      '',
      '<div className="flex w-full max-w-sm flex-col gap-4 text-sm">',
      '  <span>Content Above</span>',
      `  ${separator}`,
      '  <span>Content Below</span>',
      '</div>',
    ].join('\n');
  },
});
