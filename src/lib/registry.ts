import registry from '../../registry.json';

export interface RegistryItem {
  name: string;
  type: string;
  title?: string;
  description?: string;
}

export const registryItems: RegistryItem[] = registry.items;

/*
 * 항목 타입으로 그룹 구분 (파일 타입은 모두 registry:ui이므로 설치 위치는 동일)
 * - registry:ui : shadcn에서 제공하는 컴포넌트 (Components)
 * - registry:component : 컴포넌트를 조합해서 만든 커스텀 컴포넌트 (Widgets)
 * - registry:block : 페이지 구조를 잡는 레이아웃 (Layouts)
 */
const isComponent = (item: RegistryItem) => item.type === 'registry:ui';
const isWidget = (item: RegistryItem) => item.type === 'registry:component';
const isLayout = (item: RegistryItem) => item.type === 'registry:block';

/* 표시 이름 기준 알파벳순 정렬 */
const sortByTitle = (items: RegistryItem[]) =>
  items.toSorted((a, b) => (a.title ?? a.name).localeCompare(b.title ?? b.name));

/* 사이트에서 Components / Widgets / Layouts 그룹으로 나눠 표시 */
export const registryGroups = [
  { title: 'Components', basePath: '/components', items: sortByTitle(registryItems.filter(isComponent)) },
  { title: 'Widgets', basePath: '/widgets', items: sortByTitle(registryItems.filter(isWidget)) },
  { title: 'Layouts', basePath: '/layouts', items: sortByTitle(registryItems.filter(isLayout)) },
] as const;

const [componentGroup, widgetGroup, layoutGroup] = registryGroups;

export const getComponentItem = (name: string) => {
  return componentGroup.items.find((item) => item.name === name);
};

export const getWidgetItem = (name: string) => {
  return widgetGroup.items.find((item) => item.name === name);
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
