import { ChevronsUpDownIcon } from 'lucide-react';
import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './collapsible';

const REPOS = ['@radix-ui/primitives', '@radix-ui/colors', '@stitches/react'];

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Collapsible',
  importPath: '@/components/ui/collapsible',
  controls: {
    defaultOpen: { type: 'boolean', defaultValue: false },
    disabled: { type: 'boolean', defaultValue: false },
  },

  render: ({ defaultOpen, disabled }) => (
    <Collapsible
      key={String(defaultOpen)}
      defaultOpen={defaultOpen}
      disabled={disabled}
      className="flex w-80 flex-col gap-2"
    >
      <div className="flex items-center justify-between gap-4 px-4">
        <h4 className="text-sm font-semibold">@peduarte 님이 저장소 {REPOS.length}개에 별표를 표시했습니다</h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label="저장소 목록 펼치기">
            <ChevronsUpDownIcon />
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-4 py-2 font-mono text-sm">{REPOS[0]}</div>
      <CollapsibleContent className="flex flex-col gap-2">
        {REPOS.slice(1).map((repo) => (
          <div key={repo} className="rounded-md border px-4 py-2 font-mono text-sm">
            {repo}
          </div>
        ))}
      </CollapsibleContent>
    </Collapsible>
  ),

  code: (_, formatProps) =>
    [
      `import { ChevronsUpDownIcon } from 'lucide-react';`,
      `import { Button } from '@/components/ui/button';`,
      `import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';`,
      '',
      `const repos = [${REPOS.map((repo) => `'${repo}'`).join(', ')}];`,
      '',
      `<Collapsible${formatProps(['defaultOpen', 'disabled'])} className="flex w-80 flex-col gap-2">`,
      '  <div className="flex items-center justify-between gap-4 px-4">',
      '    <h4 className="text-sm font-semibold">@peduarte 님이 저장소 {repos.length}개에 별표를 표시했습니다</h4>',
      '    <CollapsibleTrigger asChild>',
      '      <Button variant="ghost" size="icon-sm" aria-label="저장소 목록 펼치기">',
      '        <ChevronsUpDownIcon />',
      '      </Button>',
      '    </CollapsibleTrigger>',
      '  </div>',
      '  {/* 첫 번째 저장소는 항상 표시하고, 나머지는 펼쳤을 때만 표시 */}',
      '  <div className="rounded-md border px-4 py-2 font-mono text-sm">{repos[0]}</div>',
      '  <CollapsibleContent className="flex flex-col gap-2">',
      '    {repos.slice(1).map((repo) => (',
      '      <div key={repo} className="rounded-md border px-4 py-2 font-mono text-sm">',
      '        {repo}',
      '      </div>',
      '    ))}',
      '  </CollapsibleContent>',
      '</Collapsible>',
    ].join('\n'),
});
