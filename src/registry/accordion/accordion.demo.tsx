import { definePlayground, formatDataArray } from '@/lib/playground';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './accordion';

const ITEMS = [
  {
    value: 'item-1',
    title: '접근성을 지원하나요?',
    content: '네. WAI-ARIA 디자인 패턴을 따릅니다.',
  },
  {
    value: 'item-2',
    title: '스타일이 적용되어 있나요?',
    content: '네. 다른 컴포넌트와 어울리는 기본 스타일이 적용되어 있습니다.',
  },
  {
    value: 'item-3',
    title: '애니메이션이 있나요?',
    content: '네. 기본으로 애니메이션이 적용되어 있으며, 원하면 끌 수 있습니다.',
  },
];

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Accordion',
  importPath: '@/components/ui/accordion',
  controls: {
    type: {
      type: 'select',
      options: ['single', 'multiple'],
      defaultValue: 'single',
    },
    collapsible: {
      type: 'boolean',
      defaultValue: false,
      disabled: {
        when: (values) => values.type === 'multiple',
      },
    },
    /* 처음에 펼쳐 둘 항목 (켜면 item-1) */
    defaultValue: {
      type: 'boolean',
      defaultValue: false,
    },
    disabled: { type: 'boolean', defaultValue: false },
    disabledItem: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.disabled === true },
    },
  },

  render: ({ type, collapsible, defaultValue, disabled, disabledItem }) => {
    const items = ITEMS.map((item, index) => (
      <AccordionItem key={item.value} value={item.value} disabled={disabledItem && index === ITEMS.length - 1}>
        <AccordionTrigger>{item.title}</AccordionTrigger>
        <AccordionContent>{item.content}</AccordionContent>
      </AccordionItem>
    ));
    const common = {
      disabled,
      className: 'max-w-md',
    };

    /*
     * 처음에 펼쳐 둘 항목은 item-1로 고정 (type에 따라 defaultValue 형태가 string / string[]로 다름)
     * defaultValue는 처음 렌더링될 때만 적용되므로 값이 바뀌면 key로 다시 마운트
     */
    return type === 'multiple' ? (
      <Accordion
        key={`multiple-${defaultValue}`}
        type="multiple"
        defaultValue={defaultValue ? ['item-1'] : undefined}
        {...common}
      >
        {items}
      </Accordion>
    ) : (
      <Accordion
        key={`single-${defaultValue}`}
        type="single"
        collapsible={collapsible}
        defaultValue={defaultValue ? 'item-1' : undefined}
        {...common}
      >
        {items}
      </Accordion>
    );
  },

  code: ({ type, collapsible, defaultValue, disabledItem }, formatProps) => {
    const isSingle = type === 'single';
    /* 마지막 항목 비활성화는 데이터의 disabled로 지정 */
    const items = ITEMS.map((item, index) => ({
      ...item,
      disabled: disabledItem && index === ITEMS.length - 1 ? true : undefined,
    }));
    const defaultValueProp = !defaultValue ? '' : isSingle ? ` defaultValue="item-1"` : ` defaultValue={['item-1']}`;
    const typeProps = isSingle ? ` type="single"${collapsible ? ' collapsible' : ''}` : ` type="multiple"`;
    const rootProps = `${typeProps}${defaultValueProp}${formatProps(['disabled'])}`;

    return [
      `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';`,
      '',
      ...formatDataArray('items', items),
      '',
      `<Accordion${rootProps} className="max-w-md">`,
      '  {items.map((item) => (',
      `    <AccordionItem key={item.value} value={item.value}${disabledItem ? ' disabled={item.disabled}' : ''}>`,
      '      <AccordionTrigger>{item.title}</AccordionTrigger>',
      '      <AccordionContent>{item.content}</AccordionContent>',
      '    </AccordionItem>',
      '  ))}',
      '</Accordion>',
    ].join('\n');
  },
});
