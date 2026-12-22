import { use, useState } from 'react';
import { useParams } from 'react-router';
import { PlaygroundControls } from '@/components/playground/PlaygroundControls';
import { InstallationCode } from '@/components/registry/InstallationCode';
import { UsageCode } from '@/components/registry/UsageCode';
import { loadPlayground } from '@/lib/demos';
import { type Playground, getDefaultValues, getUsageCode } from '@/lib/playground';
import { type RegistryItem, getComponentItem } from '@/lib/registry';
import NotFoundPage from './NotFound';

/* Components, Widgets 상세 페이지 공용 (getItem : 그룹에 맞는 항목 조회 함수) */
const ComponentPage = ({ getItem = getComponentItem }: { getItem?: (name: string) => RegistryItem | undefined }) => {
  const { name = '' } = useParams();
  const item = getItem(name);

  /* registry.json에 등록되지 않은 컴포넌트인 경우 */
  if (!item) return <NotFoundPage />;

  /* 다른 컴포넌트로 이동 시 Props 상태가 초기화되도록 key 지정 */
  return <ComponentDetail key={item.name} item={item} />;
};

const ComponentDetail = ({ item }: { item: RegistryItem }) => {
  /* 데모 청크를 불러오는 동안 상위 Suspense로 대기 */
  const playground = use(loadPlayground(item.name));

  return <ComponentContent item={item} playground={playground} />;
};

const ComponentContent = ({ item, playground }: { item: RegistryItem; playground?: Playground }) => {
  const [values, setValues] = useState(() => (playground ? getDefaultValues(playground.controls) : {}));

  const handleChangeValue = (key: string, value: string | boolean) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">{item.title ?? item.name}</h1>
        {item.description && <p className="text-muted-foreground">{item.description}</p>}
      </section>

      {/* 미리보기 + Props 컨트롤 (플레이그라운드) */}
      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Playground</h2>

        {playground ? (
          <div className="grid overflow-hidden rounded-lg border lg:grid-cols-[1fr_16rem]">
            <div className="flex min-h-80 items-center justify-center p-8">{playground.render(values)}</div>
            <div className="border-t p-4 lg:border-t-0 lg:border-l">
              <p className="mb-4 text-sm font-semibold">Props</p>
              <PlaygroundControls controls={playground.controls} values={values} onChange={handleChangeValue} />
            </div>
          </div>
        ) : (
          <p className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
            플레이그라운드가 없습니다.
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
          <UsageCode code={getUsageCode(playground, values)} />
        </section>
      )}
    </div>
  );
};

export default ComponentPage;
