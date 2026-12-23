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
    /* basic: Slider 자체의 props (min / max 선택지는 초기값 25 ~ 75, 50이 범위 안에 들도록 구성) */
    orientation: {
      type: 'select',
      options: ['horizontal', 'vertical'],
      defaultValue: 'horizontal',
    },
    min: { type: 'select', options: ['0', '10', '20'], defaultValue: '0' },
    max: { type: 'select', options: ['80', '90', '100'], defaultValue: '100' },
    step: { type: 'select', options: ['1', '5', '10', '25'], defaultValue: '1' },
    minStepsBetweenThumbs: {
      type: 'select',
      options: ['0', '1', '5', '10'],
      defaultValue: '0',
      disabled: { when: (values) => !values.range },
    },
    inverted: { type: 'boolean', defaultValue: false },
    disabled: { type: 'boolean', defaultValue: false },

    /* example: 값 구성 예시 */
    range: {
      type: 'boolean',
      defaultValue: false,
      group: 'example',
    },
    value: {
      type: 'boolean',
      defaultValue: true,
      group: 'example',
    },
  },

  render: ({ range, value, min, max, step, minStepsBetweenThumbs, ...props }) => {
    const sliderProps = {
      min: Number(min),
      max: Number(max),
      step: Number(step),
      minStepsBetweenThumbs: Number(minStepsBetweenThumbs),
      ...props,
    };
    /* 범위가 바뀌면 현재 값이 범위를 벗어날 수 있으므로 초기값으로 다시 생성 */
    const key = `${range}-${value}-${min}-${max}`;

    return value ? (
      <SliderPreview key={key} range={range} {...sliderProps} />
    ) : (
      <Slider
        key={key}
        defaultValue={range ? [25, 75] : [50]}
        className={props.orientation === 'vertical' ? undefined : 'max-w-xs'}
        {...sliderProps}
      />
    );
  },

  code: ({ range, value, min, max, step, minStepsBetweenThumbs, orientation }, formatProps) => {
    const initialValue = range ? '[25, 75]' : '[50]';
    /* min / max / step / minStepsBetweenThumbs는 숫자 prop이므로 기본값과 다를 때만 직접 출력 */
    const numberAttrs = [
      min === '0' ? '' : ` min={${min}}`,
      max === '100' ? '' : ` max={${max}}`,
      step === '1' ? '' : ` step={${step}}`,
      minStepsBetweenThumbs === '0' ? '' : ` minStepsBetweenThumbs={${minStepsBetweenThumbs}}`,
    ].join('');
    const props = `${numberAttrs}${formatProps(['orientation', 'inverted', 'disabled'])}`;

    /* 현재 값을 표시하지 않으면 상태 없이 초기값만 지정 (세로는 기본 최소 높이가 있어 너비 제한 불필요) */
    if (!value) {
      const className = orientation === 'vertical' ? '' : ' className="max-w-xs"';
      return [
        `import { Slider } from '@/components/ui/slider';`,
        '',
        `<Slider defaultValue={${initialValue}}${className}${props} />`,
      ].join('\n');
    }

    const wrapperClass = orientation === 'vertical' ? 'flex h-40 items-center gap-4' : 'grid w-full max-w-xs gap-3';

    /* 현재 값을 함께 표시하므로 상태를 가진 컴포넌트 형태로 표시 */
    return [
      `import { useState } from 'react';`,
      `import { Slider } from '@/components/ui/slider';`,
      '',
      'export const SliderDemo = () => {',
      `  const [value, setValue] = useState(${initialValue});`,
      '',
      '  return (',
      `    <div className="${wrapperClass}">`,
      `      <Slider value={value} onValueChange={setValue}${props} />`,
      `      <p className="text-sm text-muted-foreground tabular-nums">{value.join(' ~ ')}</p>`,
      '    </div>',
      '  );',
      '};',
    ].join('\n');
  },
});
