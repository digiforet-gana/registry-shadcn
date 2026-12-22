import { EllipsisVerticalIcon } from 'lucide-react';
import { type ToasterProps, toast } from 'sonner';
import { definePlayground } from '@/lib/playground';
import { Button } from '../button/button';
import { Toaster } from './sonner';

const MESSAGE = 'Event has been created';
const DESCRIPTION = 'Sunday, December 03, 2023 at 9:00 AM';

/* 토스트 미리보기 (버튼 + Toaster) */
const SonnerPreview = ({
  type,
  position,
  description,
  action,
  closeButton,
  richColors,
  expand,
  invert,
  duration,
  visibleToasts,
  gap,
  offset,
  dir,
}: {
  type: 'default' | 'success' | 'info' | 'warning' | 'error' | 'loading';
  position: ToasterProps['position'];
  description: boolean;
  action: boolean;
  closeButton: boolean;
  richColors: boolean;
  expand: boolean;
  invert: boolean;
  duration: string;
  visibleToasts: string;
  gap: string;
  offset: string;
  dir: ToasterProps['dir'];
}) => {
  const showToast = () => {
    const options = {
      ...(description && { description: DESCRIPTION }),
      ...(action && {
        action: (
          <Button variant="ghost" size="icon-sm" aria-label="More" className="ml-auto" onClick={() => {}}>
            <EllipsisVerticalIcon />
          </Button>
        ),
      }),
    };
    if (type === 'default') toast(MESSAGE, options);
    else toast[type](MESSAGE, options);
  };

  return (
    <>
      <Button variant="outline" onClick={showToast}>
        Show Toast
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
        dir={dir}
      />
    </>
  );
};

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Toaster',
  importPath: '@/components/ui/sonner',
  controls: {
    /* 토스트 종류 (default 외에는 종류별 아이콘 표시) */
    type: {
      type: 'select',
      options: ['default', 'success', 'info', 'warning', 'error', 'loading'],
      defaultValue: 'default',
    },
    /* 토스트가 나타나는 화면 위치 (Toaster prop) */
    position: {
      type: 'select',
      options: ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'],
      defaultValue: 'bottom-right',
    },
    /* 제목 아래 설명 */
    description: { type: 'boolean', defaultValue: true },
    /* 우측 동작 버튼 (action에는 { label, onClick } 대신 React 요소도 전달 가능) */
    action: { type: 'boolean', defaultValue: true },
    /* 토스트 좌측 상단에 닫기 버튼 표시 (Toaster prop) */
    closeButton: { type: 'boolean', defaultValue: false },
    /* success, info, warning, error 토스트를 종류별 배경색으로 강조 (Toaster prop) */
    richColors: { type: 'boolean', defaultValue: false },
    /* 토스트를 겹쳐 쌓지 않고 항상 펼쳐서 표시 (기본은 마우스를 올렸을 때만 펼침) (Toaster prop) */
    expand: { type: 'boolean', defaultValue: false },
    /* 토스트 색 반전 (밝은 테마에서는 어두운 토스트로 표시) (Toaster prop) */
    invert: { type: 'boolean', defaultValue: false },
    /* 토스트가 자동으로 사라지기까지의 시간 (ms) (Toaster prop) */
    duration: { type: 'select', options: ['2000', '4000', '10000'], defaultValue: '4000' },
    /* 동시에 보이는 최대 토스트 개수 (버튼을 여러 번 눌러 확인) (Toaster prop) */
    visibleToasts: { type: 'select', options: ['1', '3', '5'], defaultValue: '3' },
    /* 펼쳐졌을 때 토스트 사이 간격 (px) (Toaster prop) */
    gap: { type: 'select', options: ['8', '14', '24'], defaultValue: '14' },
    /* 화면 가장자리와 토스트 영역 사이 간격 (px) (Toaster prop) */
    offset: { type: 'select', options: ['16', '24', '48'], defaultValue: '24' },
    /* 글자 방향 (rtl이면 아이콘, 버튼 배치가 좌우 반전) (Toaster prop) */
    dir: { type: 'select', options: ['ltr', 'rtl'], defaultValue: 'ltr' },
  },

  render: (props) => <SonnerPreview {...props} />,

  code: ({ type, description, action, duration, visibleToasts, gap, offset }, formatProps) => {
    const call = type === 'default' ? 'toast' : `toast.${type}`;
    const options = [
      ...(description ? [`      description: '${DESCRIPTION}',`] : []),
      ...(action
        ? [
            '      action: (',
            '        <Button variant="ghost" size="icon-sm" aria-label="More" className="ml-auto" onClick={() => {}}>',
            '          <EllipsisVerticalIcon />',
            '        </Button>',
            '      ),',
          ]
        : []),
    ];
    const toastCall =
      options.length > 0 ? [`    ${call}('${MESSAGE}', {`, ...options, '    });'] : [`    ${call}('${MESSAGE}');`];

    /* 숫자 prop은 직접 출력 (기본값 duration 4000 / visibleToasts 3 / gap 14 / offset 24) */
    const numberAttrs = [
      duration === '4000' ? '' : ` duration={${duration}}`,
      visibleToasts === '3' ? '' : ` visibleToasts={${visibleToasts}}`,
      gap === '14' ? '' : ` gap={${gap}}`,
      offset === '24' ? '' : ` offset={${offset}}`,
    ].join('');
    const toasterProps = `${formatProps(['position', 'closeButton', 'richColors', 'expand', 'invert'])}${numberAttrs}${formatProps(['dir'])}`;

    return [
      ...(action ? [`import { EllipsisVerticalIcon } from 'lucide-react';`] : []),
      `import { toast } from 'sonner';`,
      `import { Button } from '@/components/ui/button';`,
      `import { Toaster } from '@/components/ui/sonner';`,
      '',
      'export const SonnerDemo = () => {',
      '  /* 토스트를 띄우고 싶은 곳에서 toast() 호출 */',
      '  const showToast = () => {',
      ...toastCall,
      '  };',
      '',
      '  return (',
      '    <>',
      '      <Button variant="outline" onClick={showToast}>',
      '        Show Toast',
      '      </Button>',
      '      {/* 실제 프로젝트에서는 앱 최상단(레이아웃)에 한 번만 배치 */}',
      `      <Toaster${toasterProps} />`,
      '    </>',
      '  );',
      '};',
    ].join('\n');
  },
});
