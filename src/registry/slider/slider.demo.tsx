import { useState } from 'react';
import { definePlayground } from '@/lib/playground';
import { Slider } from './slider';

type PreviewProps = {
  range: boolean;
  min: number;
  max: number;
  step: number;
  minStepsBetweenThumbs: number;
  orientation: 'horizontal' | 'vertical';
  dir: 'ltr' | 'rtl';
  inverted: boolean;
  disabled: boolean;
};

/* 현재 값을 함께 표시하기 위한 미리보기 컴포넌트 */
const SliderPreview = ({ range, orientation, ...props }: PreviewProps) => {
  const [value, setValue] = useState(range ? [25, 75] : [50]);

  return (
    <div className={orientation === 'vertical' ? 'flex h-40 items-center gap-4' : 'grid w-full max-w-xs gap-3'}>
      <Slider value={value} onValueChange={setValue} orientation={orientation} {...props} />
      <p className="text-sm text-muted-foreground tabular-nums">{value.join(' ~ ')}</p>
    </div>
  );
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Slider',
  importPath: '@/components/ui/slider',
  controls: {
    /* 범위 선택 (값 2개를 전달하면 손잡이가 2개 표시) */
    range: { type: 'boolean', defaultValue: false },
    /* 선택 가능한 최솟값 / 최댓값 (초기값 25 ~ 75, 50이 범위 안에 들도록 선택지 구성) */
    min: { type: 'select', options: ['0', '10', '20'], defaultValue: '0' },
    max: { type: 'select', options: ['80', '90', '100'], defaultValue: '100' },
    /* 값이 바뀌는 단위 */
    step: { type: 'select', options: ['1', '5', '10', '25'], defaultValue: '1' },
    /* 손잡이 사이에 유지할 최소 간격 (step 개수 기준, range일 때만 적용) */
    minStepsBetweenThumbs: { type: 'select', options: ['0', '1', '5', '10'], defaultValue: '0' },
    orientation: { type: 'select', options: ['horizontal', 'vertical'], defaultValue: 'horizontal' },
    /* 텍스트 방향 (rtl이면 가로 슬라이더의 값 증가 방향이 오른쪽 → 왼쪽) */
    dir: { type: 'select', options: ['ltr', 'rtl'], defaultValue: 'ltr' },
    /* 값 증가 방향을 반대로 뒤집음 */
    inverted: { type: 'boolean', defaultValue: false },
    disabled: { type: 'boolean', defaultValue: false },
  },

  render: ({ range, min, max, step, minStepsBetweenThumbs, ...props }) => (
    <SliderPreview
      /* 범위가 바뀌면 현재 값이 범위를 벗어날 수 있으므로 초기값으로 다시 생성 */
      key={`${range}-${min}-${max}`}
      range={range}
      min={Number(min)}
      max={Number(max)}
      step={Number(step)}
      minStepsBetweenThumbs={Number(minStepsBetweenThumbs)}
      {...props}
    />
  ),

  /* 미리보기와 같이 현재 값을 함께 표시하므로 상태를 가진 컴포넌트 형태로 표시 */
  code: ({ range, min, max, step, minStepsBetweenThumbs, orientation }, formatProps) => {
    const initialValue = range ? '[25, 75]' : '[50]';
    /* min / max / step / minStepsBetweenThumbs는 숫자 prop이므로 기본값과 다를 때만 직접 출력 */
    const numberAttrs = [
      min === '0' ? '' : ` min={${min}}`,
      max === '100' ? '' : ` max={${max}}`,
      step === '1' ? '' : ` step={${step}}`,
      minStepsBetweenThumbs === '0' ? '' : ` minStepsBetweenThumbs={${minStepsBetweenThumbs}}`,
    ].join('');
    const wrapperClass = orientation === 'vertical' ? 'flex h-40 items-center gap-4' : 'grid w-full max-w-xs gap-3';

    return [
      `import { useState } from 'react';`,
      `import { Slider } from '@/components/ui/slider';`,
      '',
      'const SliderDemo = () => {',
      `  const [value, setValue] = useState(${initialValue});`,
      '',
      '  return (',
      `    <div className="${wrapperClass}">`,
      `      <Slider value={value} onValueChange={setValue}${numberAttrs}${formatProps(['orientation', 'dir', 'inverted', 'disabled'])} />`,
      `      <p className="text-sm text-muted-foreground tabular-nums">{value.join(' ~ ')}</p>`,
      '    </div>',
      '  );',
      '};',
    ].join('\n');
  },
});
