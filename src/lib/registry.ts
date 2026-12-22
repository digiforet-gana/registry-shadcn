import registry from '../../registry.json';

export interface RegistryItem {
  name: string;
  type: string;
  title?: string;
  description?: string;
}

export const registryItems: RegistryItem[] = registry.items;

/* 여러 파일로 구성된 레이아웃은 registry:block 타입으로 등록 */
const isLayout = (item: RegistryItem) => item.type === 'registry:block';

/* 표시 이름 기준 알파벳순 정렬 */
const sortByTitle = (items: RegistryItem[]) =>
  items.toSorted((a, b) => (a.title ?? a.name).localeCompare(b.title ?? b.name));

/* 사이트에서 Components / Layouts 그룹으로 나눠 표시 */
export const registryGroups = [
  { title: 'Components', basePath: '/components', items: sortByTitle(registryItems.filter((item) => !isLayout(item))) },
  { title: 'Layouts', basePath: '/layouts', items: sortByTitle(registryItems.filter(isLayout)) },
] as const;

const [componentGroup, layoutGroup] = registryGroups;

export const getComponentItem = (name: string) => {
  return componentGroup.items.find((item) => item.name === name);
};

export const getLayoutItem = (name: string) => {
  return layoutGroup.items.find((item) => item.name === name);
};

/* 배포 URL로 설치하는 명령어 */
export const getInstallCommand = (name: string) => {
  const url = new URL(`${import.meta.env.BASE_URL}r/${name}.json`, window.location.origin);
  return `npx shadcn@latest add ${url.href}`;
};

/* 네임스페이스로 설치하는 명령어 */
export const getNamespaceInstallCommand = (name: string) => {
  const REGISTRY_NAMESPACE = '@digiforet';
  return `npx shadcn@latest add ${REGISTRY_NAMESPACE}/${name}`;
};
