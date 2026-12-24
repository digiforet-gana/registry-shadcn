import { definePlayground } from '@/lib/playground';
import { AspectRatio } from './aspect-ratio';

const IMAGE_SRC = 'https://avatar.vercel.sh/shadcn1';

/* 입력값을 양수로 변환 (숫자로 읽을 수 없거나 0 이하면 null) */
const toPositiveNumber = (input: string) => {
  const text = input.trim();
  const value = Number(text);

  return text !== '' && value > 0 ? value : null;
};

/*
 * '가로:세로' 입력값을 비율로 변환
 * 둘 중 하나라도 잘못된 값이면 null (AspectRatio 기본 비율 1:1로 표시)
 */
const parseRatio = (input: string) => {
  const [widthInput = '', heightInput = ''] = input.split(':');
  const [x, y] = [toPositiveNumber(widthInput), toPositiveNumber(heightInput)];

  return x !== null && y !== null ? { value: x / y, expression: `${x} / ${y}`, label: `${x}:${y}` } : null;
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'AspectRatio',
  importPath: '@/components/ui/aspect-ratio',
  controls: {
    ratio: { type: 'ratio', defaultValue: '1:1' },

    /* image: 비율에 맞춰 잘리는 이미지 예시 (끄면 비율 텍스트 표시) */
    image: {
      type: 'boolean',
      defaultValue: false,
      group: 'image',
    },
  },

  /* AspectRatio는 감싸는 영역의 너비를 기준으로 높이를 정함 */
  render: ({ ratio: ratioInput, image }) => {
    const ratio = parseRatio(ratioInput);

    return (
      <div className="w-64">
        {image ? (
          <AspectRatio ratio={ratio?.value} className="rounded-lg bg-muted">
            <img src={IMAGE_SRC} alt="예시 이미지" className="size-full rounded-lg object-cover" />
          </AspectRatio>
        ) : (
          <AspectRatio ratio={ratio?.value} className="flex items-center justify-center rounded-lg bg-muted">
            <span className="text-sm font-medium text-muted-foreground">{ratio?.label ?? '1:1'}</span>
          </AspectRatio>
        )}
      </div>
    );
  },

  code: ({ ratio: ratioInput, image }) => {
    const ratio = parseRatio(ratioInput);
    /* 1:1(기본값)이면 ratio 생략 */
    const ratioProp = ratio && ratio.value !== 1 ? ` ratio={${ratio.expression}}` : '';

    return [
      `import { AspectRatio } from '@/components/ui/aspect-ratio';`,
      '',
      '<div className="w-64">',
      ...(image
        ? [
            `  <AspectRatio${ratioProp} className="rounded-lg bg-muted">`,
            `    <img src="${IMAGE_SRC}" alt="예시 이미지" className="size-full rounded-lg object-cover" />`,
          ]
        : [
            `  <AspectRatio${ratioProp} className="flex items-center justify-center rounded-lg bg-muted">`,
            `    <span className="text-sm font-medium text-muted-foreground">${ratio?.label ?? '1:1'}</span>`,
          ]),
      '  </AspectRatio>',
      '</div>',
    ].join('\n');
  },
});
