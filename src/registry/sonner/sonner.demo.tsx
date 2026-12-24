import { EllipsisVerticalIcon } from 'lucide-react';
import { type ToasterProps, toast } from 'sonner';
import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import { Toaster } from './sonner';

const MESSAGE = '일정이 등록되었습니다';
const DESCRIPTION = '2023년 12월 3일 (일) 오전 9:00';

/* 토스트 미리보기 (버튼 + Toaster) */
const SonnerPreview = ({
  type,
  description,
  action,
  cancel,
  position,
  closeButton,
  richColors,
  expand,
  invert,
  duration,
  visibleToasts,
  gap,
  offset,
}: {
  type: 'default' | 'success' | 'info' | 'warning' | 'error' | 'loading';
  description: boolean;
  action: boolean;
  cancel: boolean;
  position: ToasterProps['position'];
  closeButton: boolean;
  richColors: boolean;
  expand: boolean;
  invert: boolean;
  duration: string;
  visibleToasts: string;
  gap: string;
  offset: string;
}) => {
  const showToast = () => {
    const options = {
      description: description ? DESCRIPTION : undefined,
      action: action ? (
        <Button variant="ghost" size="icon-sm" aria-label="더보기" className="ml-auto" onClick={() => {}}>
          <EllipsisVerticalIcon />
        </Button>
      ) : undefined,
      cancel: cancel ? { label: '취소', onClick: () => {} } : undefined,
    };
    if (type === 'default') toast(MESSAGE, options);
    else toast[type](MESSAGE, options);
  };

  return (
    <>
      <Button variant="outline" onClick={showToast}>
        토스트 표시
      </Button>
      <Toaster
        position={position}
        closeButton={closeButton}
        richColors={richColors}
        expand={expand}
        invert={invert}
        duration={Number(duration)}
        visibleToasts={Number(visibleToasts)}
        gap={Number(gap)}
        offset={Number(offset)}
      />
    </>
  );
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Toaster',
  importPath: '@/components/ui/sonner',
  controls: {
    /* basic: Toaster의 props */
    position: {
      type: 'select',
      options: ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'],
      defaultValue: 'bottom-right',
    },
    offset: {
      type: 'select',
      options: ['16', '24', '48'],
      defaultValue: '24',
      unit: 'px',
    },
    gap: {
      type: 'select',
      options: ['8', '14', '24'],
      defaultValue: '14',
      unit: 'px',
    },
    visibleToasts: {
      type: 'select',
      options: ['1', '3', '5'],
      defaultValue: '3',
    },
    duration: {
      type: 'select',
      options: ['2000', '4000', '10000'],
      defaultValue: '4000',
      unit: 'ms',
    },
    expand: {
      type: 'boolean',
      defaultValue: false,
    },
    richColors: {
      type: 'boolean',
      defaultValue: false,
    },
    invert: {
      type: 'boolean',
      defaultValue: false,
    },
    closeButton: { type: 'boolean', defaultValue: false },

    /* toast: 버튼을 눌러 띄우는 토스트 예시 (호출할 toast 함수와 옵션) */
    type: {
      type: 'select',
      options: ['default', 'success', 'info', 'warning', 'error', 'loading'],
      defaultValue: 'default',
      group: 'toast',
    },
    description: {
      type: 'boolean',
      defaultValue: true,
      group: 'toast',
    },
    action: {
      type: 'boolean',
      defaultValue: true,
      group: 'toast',
    },
    cancel: {
      type: 'boolean',
      defaultValue: false,
      group: 'toast',
    },
  },

  render: (props) => <SonnerPreview {...props} />,

  code: ({ type, description, action, cancel, duration, visibleToasts, gap, offset }, formatProps) => {
    const call = type === 'default' ? 'toast' : `toast.${type}`;
    /* 옵션(description / action / cancel)이 없으면 제목만 전달 */
    const options = [
      ...(description ? [`    description: '${DESCRIPTION}',`] : []),
      ...(action
        ? [
            '    action: (',
            '      <Button variant="ghost" size="icon-sm" aria-label="더보기" className="ml-auto" onClick={() => {}}>',
            '        <EllipsisVerticalIcon />',
            '      </Button>',
            '    ),',
          ]
        : []),
      ...(cancel ? [`    cancel: { label: '취소', onClick: () => {} },`] : []),
    ];
    const toastCall =
      options.length > 0 ? [`  ${call}('${MESSAGE}', {`, ...options, '  });'] : [`  ${call}('${MESSAGE}');`];

    /* 숫자 prop은 직접 출력 (기본값 duration 4000 / visibleToasts 3 / gap 14 / offset 24) */
    const numberAttrs = [
      duration === '4000' ? '' : ` duration={${duration}}`,
      visibleToasts === '3' ? '' : ` visibleToasts={${visibleToasts}}`,
      gap === '14' ? '' : ` gap={${gap}}`,
      offset === '24' ? '' : ` offset={${offset}}`,
    ].join('');
    const toasterProps = `${formatProps(['position', 'closeButton', 'richColors', 'expand', 'invert'])}${numberAttrs}`;

    return [
      ...(action ? [`import { EllipsisVerticalIcon } from 'lucide-react';`] : []),
      `import { toast } from 'sonner';`,
      `import { Button } from '@/components/ui/button';`,
      `import { Toaster } from '@/components/ui/sonner';`,
      '',
      '/* 토스트를 띄우고 싶은 곳에서 toast() 호출 */',
      'const showToast = () => {',
      ...toastCall,
      '};',
      '',
      '<>',
      '  <Button variant="outline" onClick={showToast}>',
      '    토스트 표시',
      '  </Button>',
      '  {/* 실제 프로젝트에서는 앱 최상단(레이아웃)에 한 번만 배치 */}',
      `  <Toaster${toasterProps} />`,
      '</>',
    ].join('\n');
  },
});
