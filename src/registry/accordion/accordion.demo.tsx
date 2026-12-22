import { definePlayground } from '@/lib/playground';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './accordion';

const ITEMS = [
  {
    value: 'item-1',
    title: 'Is it accessible?',
    content: 'Yes. It adheres to the WAI-ARIA design pattern.',
  },
  {
    value: 'item-2',
    title: 'Is it styled?',
    content: "Yes. It comes with default styles that match the other components' aesthetic.",
  },
  {
    value: 'item-3',
    title: 'Is it animated?',
    content: "Yes. It's animated by default, but you can disable it if you prefer.",
  },
];

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Accordion',
  importPath: '@/components/ui/accordion',
  controls: {
    /* single: 한 번에 하나만 펼침, multiple: 여러 개 동시에 펼침 */
    type: { type: 'select', options: ['single', 'multiple'], defaultValue: 'single' },
    /* 처음에 펼쳐 둘 항목 (none: 모두 접힌 상태로 시작) */
    defaultValue: { type: 'select', options: ['none', 'item-1', 'item-2', 'item-3'], defaultValue: 'item-1' },
    /* 열린 항목을 다시 눌러 닫을 수 있는지 여부 (type="single"일 때만 적용) */
    collapsible: { type: 'boolean', defaultValue: true },
    /* 마지막 항목 비활성화 */
    disabled: { type: 'boolean', defaultValue: false },
    /* 아코디언 전체 비활성화 (Accordion의 disabled) */
    rootDisabled: { type: 'boolean', defaultValue: false },
    /* 키보드 화살표 이동 방향 (vertical: ↑↓, horizontal: ←→) */
    orientation: { type: 'select', options: ['vertical', 'horizontal'], defaultValue: 'vertical' },
    /* 읽기 방향 (rtl이면 horizontal에서 ←→ 키 동작이 반대) */
    dir: { type: 'select', options: ['ltr', 'rtl'], defaultValue: 'ltr' },
  },

  render: ({ type, defaultValue, collapsible, disabled, rootDisabled, orientation, dir }) => {
    const items = ITEMS.map((item, index) => (
      <AccordionItem key={item.value} value={item.value} disabled={disabled && index === ITEMS.length - 1}>
        <AccordionTrigger>{item.title}</AccordionTrigger>
        <AccordionContent>{item.content}</AccordionContent>
      </AccordionItem>
    ));
    const hasDefault = defaultValue !== 'none';
    const common = {
      disabled: rootDisabled,
      orientation,
      dir,
      className: 'max-w-md',
    };

    /* type에 따라 defaultValue 형태(string / string[])가 달라지고, defaultValue는 처음 마운트될 때만 적용되므로 key로 다시 마운트 */
    return type === 'multiple' ? (
      <Accordion
        key={`multiple-${defaultValue}`}
        type="multiple"
        defaultValue={hasDefault ? [defaultValue] : undefined}
        {...common}
      >
        {items}
      </Accordion>
    ) : (
      <Accordion
        key={`single-${defaultValue}`}
        type="single"
        collapsible={collapsible}
        defaultValue={hasDefault ? defaultValue : undefined}
        {...common}
      >
        {items}
      </Accordion>
    );
  },

  code: ({ type, defaultValue, collapsible, disabled }, formatProps) => {
    const isSingle = type === 'single';
    const items = ITEMS.flatMap((item, index) => [
      `  <AccordionItem value="${item.value}"${disabled && index === ITEMS.length - 1 ? ' disabled' : ''}>`,
      `    <AccordionTrigger>${item.title}</AccordionTrigger>`,
      `    <AccordionContent>${item.content}</AccordionContent>`,
      '  </AccordionItem>',
    ]);
    const defaultValueProp =
      defaultValue === 'none'
        ? ''
        : isSingle
          ? ` defaultValue="${defaultValue}"`
          : ` defaultValue={['${defaultValue}']}`;
    const typeProps = isSingle ? ` type="single"${collapsible ? ' collapsible' : ''}` : ` type="multiple"`;
    /* rootDisabled는 Accordion의 disabled로 출력 */
    const rootProps = `${typeProps}${defaultValueProp}${formatProps(['rootDisabled']).replace('rootDisabled', 'disabled')}${formatProps(['orientation', 'dir'])}`;

    return [
      `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';`,
      '',
      `<Accordion${rootProps} className="max-w-md">`,
      ...items,
      '</Accordion>',
    ].join('\n');
  },
});
