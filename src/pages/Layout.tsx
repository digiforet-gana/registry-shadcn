import { use, useState } from 'react';
import { useParams } from 'react-router';
import { ExternalLinkIcon, MonitorIcon, SmartphoneIcon, TabletIcon } from 'lucide-react';
import { PlaygroundControls } from '@/components/playground/PlaygroundControls';
import { InstallationCode } from '@/components/registry/InstallationCode';
import { Button } from '@/components/ui/button';
import { loadPlayground } from '@/lib/demos';
import { type Playground, getDefaultValues, getUsageCode, toSearchParams } from '@/lib/playground';
import { type RegistryItem, getLayoutItem } from '@/lib/registry';
import { cn } from '@/lib/utils';
import NotFoundPage from './NotFound';

/* 미리보기 화면 폭 (반응형 동작 확인용) */
const VIEWPORTS = [
  { name: 'desktop', label: '데스크톱', width: '100%', icon: MonitorIcon },
  { name: 'tablet', label: '태블릿', width: '768px', icon: TabletIcon },
  { name: 'mobile', label: '모바일', width: '375px', icon: SmartphoneIcon },
] as const;

type Viewport = (typeof VIEWPORTS)[number]['name'];

const LayoutPage = () => {
  const { name = '' } = useParams();
  const item = getLayoutItem(name);

  /* registry.json에 등록되지 않은 레이아웃인 경우 */
  if (!item) return <NotFoundPage />;

  /* 다른 레이아웃으로 이동 시 Props, 화면 폭 상태가 초기화되도록 key 지정 */
  return <LayoutDetail key={item.name} item={item} />;
};

const LayoutDetail = ({ item }: { item: RegistryItem }) => {
  /* 데모 청크를 불러오는 동안 상위 Suspense로 대기 */
  const playground = use(loadPlayground(item.name));

  return <LayoutContent item={item} playground={playground} />;
};

const LayoutContent = ({ item, playground }: { item: RegistryItem; playground?: Playground }) => {
  const [values, setValues] = useState(() => (playground ? getDefaultValues(playground.controls) : {}));
  const [viewport, setViewport] = useState<Viewport>('desktop');

  const handleChangeValue = (key: string, value: string | boolean) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  /* 사이트 레이아웃 없이 데모만 표시하는 경로를 iframe으로 불러와서, 레이아웃이 화면 전체를 기준으로 동작하도록 처리 */
  const query = playground ? toSearchParams(playground.controls, values).toString() : '';
  const previewUrl = `${import.meta.env.BASE_URL}preview/${item.name}${query ? `?${query}` : ''}`;
  const previewWidth = VIEWPORTS.find((v) => v.name === viewport)?.width;
  const hasControls = playground && Object.keys(playground.controls).length > 0;

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">{item.title ?? item.name}</h1>
        {item.description && <p className="text-muted-foreground">{item.description}</p>}
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold">Preview</h2>

          {playground && (
            <div className="flex items-center gap-1">
              {VIEWPORTS.map(({ name, label, icon: Icon }) => (
                <Button
                  key={name}
                  variant={viewport === name ? 'secondary' : 'ghost'}
                  size="icon"
                  aria-label={label}
                  aria-pressed={viewport === name}
                  onClick={() => setViewport(name)}
                >
                  <Icon />
                </Button>
              ))}
              <Button variant="ghost" size="icon" aria-label="새 창에서 열기" asChild>
                <a href={previewUrl} target="_blank" rel="noreferrer">
                  <ExternalLinkIcon />
                </a>
              </Button>
            </div>
          )}
        </div>

        {/* 미리보기 + Props 컨트롤 (컴포넌트 페이지와 같은 배치) */}
        {playground ? (
          <div className={cn('grid overflow-hidden rounded-lg border', hasControls && 'lg:grid-cols-[1fr_16rem]')}>
            <div className="min-w-0 overflow-x-auto bg-muted/40">
              <iframe
                src={previewUrl}
                title={`${item.title ?? item.name} 미리보기`}
                className="mx-auto block h-[70svh] min-h-120 w-full bg-background transition-[max-width]"
                style={{ maxWidth: previewWidth }}
              />
            </div>

            {hasControls && (
              <div className="border-t p-4 lg:border-t-0 lg:border-l">
                <p className="mb-4 text-sm font-semibold">Props</p>
                <PlaygroundControls controls={playground.controls} values={values} onChange={handleChangeValue} />
              </div>
            )}
          </div>
        ) : (
          <p className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
            미리보기가 없습니다.
          </p>
        )}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Installation</h2>
        <InstallationCode name={item.name} />
      </section>

      {playground && (
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">Usage</h2>
          <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-sm">
            <code>{getUsageCode(playground, values)}</code>
          </pre>
        </section>
      )}
    </div>
  );
};

export default LayoutPage;
