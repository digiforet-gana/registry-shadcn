import { useState } from 'react';
import { definePlayground, formatDataArray } from '@/lib/playground';
import { Checkbox } from '../checkbox/checkbox';
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from './table';

const INVOICES = [
  { invoice: 'INV001', status: '결제 완료', method: '신용카드', amount: '₩250,000' },
  { invoice: 'INV002', status: '대기 중', method: '간편결제', amount: '₩150,000' },
  { invoice: 'INV003', status: '미결제', method: '계좌이체', amount: '₩350,000' },
  { invoice: 'INV004', status: '결제 완료', method: '신용카드', amount: '₩450,000' },
  { invoice: 'INV005', status: '결제 완료', method: '간편결제', amount: '₩550,000' },
  { invoice: 'INV006', status: '대기 중', method: '계좌이체', amount: '₩200,000' },
  { invoice: 'INV007', status: '미결제', method: '신용카드', amount: '₩300,000' },
];

const CAPTION = '최근 청구서 목록입니다.';
const TOTAL = '₩2,250,000';

type PreviewProps = { header: boolean; selectable: boolean; caption: boolean; footer: boolean };

/* 행 선택 상태를 관리하기 위한 미리보기 컴포넌트 */
const TablePreview = ({ header, selectable, caption, footer }: PreviewProps) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleRow = (invoice: string, checked: boolean) =>
    setSelected((prev) => (checked ? [...prev, invoice] : prev.filter((id) => id !== invoice)));

  return (
    <Table className="min-w-md">
      {caption && <TableCaption>{CAPTION}</TableCaption>}
      {header && (
        <TableHeader>
          <TableRow>
            {selectable && <TableHead className="w-8" />}
            <TableHead className="w-25">청구서</TableHead>
            <TableHead>상태</TableHead>
            <TableHead>결제 수단</TableHead>
            <TableHead className="text-right">금액</TableHead>
          </TableRow>
        </TableHeader>
      )}
      <TableBody>
        {INVOICES.map((invoice) => {
          const isSelected = selectable && selected.includes(invoice.invoice);

          return (
            <TableRow key={invoice.invoice} data-state={isSelected ? 'selected' : undefined}>
              {selectable && (
                <TableCell>
                  <Checkbox
                    checked={isSelected}
                    onCheckedChange={(checked) => toggleRow(invoice.invoice, checked === true)}
                    aria-label={`${invoice.invoice} 선택`}
                  />
                </TableCell>
              )}
              <TableCell className="font-medium">{invoice.invoice}</TableCell>
              <TableCell>{invoice.status}</TableCell>
              <TableCell>{invoice.method}</TableCell>
              <TableCell className="text-right">{invoice.amount}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
      {footer && (
        <TableFooter>
          <TableRow>
            <TableCell colSpan={selectable ? 4 : 3}>합계</TableCell>
            <TableCell className="text-right">{TOTAL}</TableCell>
          </TableRow>
        </TableFooter>
      )}
    </Table>
  );
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Table',
  importPath: '@/components/ui/table',
  controls: {
    /* basic: Table 자체에는 별도 prop이 없음 (HTML table 속성과 className만 전달) */

    /* content: 열 제목 / 표 아래 설명 / 합계 행 예시 */
    header: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    caption: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    footer: {
      type: 'boolean',
      defaultValue: true,
      group: 'content',
    },
    /* select: 행 선택 예시 */
    selectable: {
      type: 'boolean',
      defaultValue: false,
      group: 'select',
    },
  },

  render: (props) => <TablePreview {...props} />,

  code: ({ header, selectable, caption, footer }) => {
    const components = [
      'Table',
      'TableBody',
      ...(caption ? ['TableCaption'] : []),
      'TableCell',
      ...(footer ? ['TableFooter'] : []),
      ...(header ? ['TableHead', 'TableHeader'] : []),
      'TableRow',
    ];
    const table = [
      '<Table className="min-w-md">',
      ...(caption ? [`  <TableCaption>${CAPTION}</TableCaption>`] : []),
      ...(header
        ? [
            '  <TableHeader>',
            '    <TableRow>',
            ...(selectable ? ['      <TableHead className="w-8" />'] : []),
            '      <TableHead className="w-25">청구서</TableHead>',
            '      <TableHead>상태</TableHead>',
            '      <TableHead>결제 수단</TableHead>',
            '      <TableHead className="text-right">금액</TableHead>',
            '    </TableRow>',
            '  </TableHeader>',
          ]
        : []),
      '  <TableBody>',
      '    {invoices.map((invoice) => (',
      ...(selectable
        ? [
            '      <TableRow',
            '        key={invoice.invoice}',
            "        data-state={selected.includes(invoice.invoice) ? 'selected' : undefined}",
            '      >',
            '        <TableCell>',
            '          <Checkbox',
            '            checked={selected.includes(invoice.invoice)}',
            '            onCheckedChange={(checked) => toggleRow(invoice.invoice, checked === true)}',
            '            aria-label={`${invoice.invoice} 선택`}',
            '          />',
            '        </TableCell>',
          ]
        : ['      <TableRow key={invoice.invoice}>']),
      '        <TableCell className="font-medium">{invoice.invoice}</TableCell>',
      '        <TableCell>{invoice.status}</TableCell>',
      '        <TableCell>{invoice.method}</TableCell>',
      '        <TableCell className="text-right">{invoice.amount}</TableCell>',
      '      </TableRow>',
      '    ))}',
      '  </TableBody>',
      ...(footer
        ? [
            '  <TableFooter>',
            '    <TableRow>',
            `      <TableCell colSpan={${selectable ? 4 : 3}}>합계</TableCell>`,
            `      <TableCell className="text-right">${TOTAL}</TableCell>`,
            '    </TableRow>',
            '  </TableFooter>',
          ]
        : []),
      '</Table>',
    ];

    return [
      ...(selectable
        ? [`import { useState } from 'react';`, `import { Checkbox } from '@/components/ui/checkbox';`]
        : []),
      `import {`,
      ...components.map((name) => `  ${name},`),
      `} from '@/components/ui/table';`,
      '',
      ...formatDataArray('invoices', INVOICES),
      '',
      /* 행 선택은 상태가 필요하므로 바로 동작하는 컴포넌트 형태로 표시 */
      ...(selectable
        ? [
            'export const TableDemo = () => {',
            '  const [selected, setSelected] = useState<string[]>([]);',
            '',
            '  const toggleRow = (invoice: string, checked: boolean) =>',
            '    setSelected((prev) => (checked ? [...prev, invoice] : prev.filter((id) => id !== invoice)));',
            '',
            '  return (',
            ...table.map((line) => `    ${line}`),
            '  );',
            '};',
          ]
        : table),
    ].join('\n');
  },
});
