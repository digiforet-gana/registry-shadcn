import { useState } from 'react';
import { type PlaygroundValues, definePlayground } from '@/lib/playground';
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

/* 처음 값이 있는지 (현재 값 표시는 상태 값으로, 아니면 defaultValue로 지정) */
const hasInitialValue = (values: PlaygroundValues) => values.value === true || values.defaultValue === true;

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
      disabled: { when: (values) => !values.range || !hasInitialValue(values) },
    },
    /*
     * 처음 값 (켜면 50, range면 25 ~ 75 / 끄면 min 위치의 손잡이 하나)
     * 현재 값 표시(value)를 켜면 상태 값(value prop)을 사용하므로 비활성화
     */
    defaultValue: {
      type: 'boolean',
      defaultValue: false,
      disabled: { when: (values) => values.value === true },
    },
    inverted: { type: 'boolean', defaultValue: false },
    disabled: { type: 'boolean', defaultValue: false },

    /* example: 값 구성 예시 */
    /* 손잡이 개수는 처음 값의 개수로 정해지므로, 처음 값이 없으면 비활성화 */
    range: {
      type: 'boolean',
      defaultValue: false,
      group: 'example',
      disabled: { when: (values) => !hasInitialValue(values) },
    },
    value: {
      type: 'boolean',
      defaultValue: true,
      group: 'example',
    },
  },

  render: ({ range, value, defaultValue, min, max, step, minStepsBetweenThumbs, ...props }) => {
    /* 처음 값이 없으면 손잡이가 하나뿐이므로 range 적용 안 함 */
    const isRange = range && (value || defaultValue);
    const sliderProps = {
      min: Number(min),
      max: Number(max),
      step: Number(step),
      minStepsBetweenThumbs: Number(minStepsBetweenThumbs),
      ...props,
    };
    /* 범위가 바뀌면 현재 값이 범위를 벗어날 수 있으므로 초기값으로 다시 생성 (defaultValue도 처음 렌더링될 때만 적용되므로 다시 생성) */
    const key = `${isRange}-${value}-${defaultValue}-${min}-${max}`;

    return value ? (
      <SliderPreview key={key} range={isRange} {...sliderProps} />
    ) : (
      <Slider
        key={key}
        defaultValue={defaultValue ? (isRange ? [25, 75] : [50]) : undefined}
        className={props.orientation === 'vertical' ? undefined : 'max-w-xs'}
        {...sliderProps}
      />
    );
  },

  code: ({ range, value, defaultValue, min, max, step, minStepsBetweenThumbs, orientation }, formatProps) => {
    const isRange = range && (value || defaultValue);
    const initialValue = isRange ? '[25, 75]' : '[50]';
    /* min / max / step / minStepsBetweenThumbs는 숫자 prop이므로 기본값과 다를 때만 직접 출력 */
    const numberAttrs = [
      min === '0' ? '' : ` min={${min}}`,
      max === '100' ? '' : ` max={${max}}`,
      step === '1' ? '' : ` step={${step}}`,
      !isRange || minStepsBetweenThumbs === '0' ? '' : ` minStepsBetweenThumbs={${minStepsBetweenThumbs}}`,
    ].join('');
    const props = `${numberAttrs}${formatProps(['orientation', 'inverted', 'disabled'])}`;

    /* 현재 값을 표시하지 않으면 상태 없이 초기값만 지정 (세로는 기본 최소 높이가 있어 너비 제한 불필요) */
    if (!value) {
      const className = orientation === 'vertical' ? '' : ' className="max-w-xs"';
      return [
        `import { Slider } from '@/components/ui/slider';`,
        '',
        `<Slider${defaultValue ? ` defaultValue={${initialValue}}` : ''}${className}${props} />`,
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
