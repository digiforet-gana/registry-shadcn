import { definePlayground, formatDataArray } from '@/lib/playground';
import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from './avatar';

/* 그룹 예시에 사용할 사용자 목록 (online이면 상태 표시 점을 붙임) */
const USERS = [
  { src: 'https://github.com/shadcn.png', alt: '@shadcn', fallback: 'CN', online: true },
  { src: 'https://github.com/maxleiter.png', alt: '@maxleiter', fallback: 'LR' },
  { src: 'https://github.com/evilrabbit.png', alt: '@evilrabbit', fallback: 'ER' },
];

/* 상태 표시 점 스타일 */
const BADGE_CLASS = 'bg-green-600 dark:bg-green-800';

/* 사이트 플레이그라운드 전용 파일 (registry.json에 등록하지 않으므로 배포되지 않음) */
export default definePlayground({
  component: 'Avatar',
  importPath: '@/components/ui/avatar',
  controls: {
    /* basic: Avatar 자체의 props */
    size: {
      type: 'select',
      options: ['default', 'sm', 'lg'],
      defaultValue: 'default',
    },
    delayMs: {
      type: 'select',
      options: ['none', '300', '600', '1000'],
      defaultValue: 'none',
    },

    /* image: 프로필 이미지 (AvatarImage), 끄면 fallback(이니셜)만 표시 */
    image: {
      type: 'boolean',
      defaultValue: true,
      group: 'image',
    },
    /* badge: 우측 하단 상태 표시 점 (AvatarBadge) */
    badge: {
      type: 'boolean',
      defaultValue: false,
      group: 'badge',
    },
    /* group: 여러 명을 겹쳐 표시 (AvatarGroup) + 나머지 인원 수 (AvatarGroupCount), 끄면 아바타 하나만 표시 */
    group: {
      type: 'boolean',
      defaultValue: false,
      group: 'group',
    },
  },

  render: ({ size, delayMs, group, image, badge }) => {
    const users = group ? USERS : USERS.slice(0, 1);
    const avatars = users.map((user) => (
      /* delayMs는 처음 마운트될 때부터 적용되므로, 값이 바뀌면 key로 다시 마운트해 대기 동작을 확인 */
      <Avatar key={`${user.alt}-${delayMs}-${image}`} size={size}>
        {image && <AvatarImage src={user.src} alt={user.alt} />}
        <AvatarFallback delayMs={delayMs === 'none' ? undefined : Number(delayMs)}>{user.fallback}</AvatarFallback>
        {badge && user.online && <AvatarBadge className={BADGE_CLASS} />}
      </Avatar>
    ));

    return group ? (
      <AvatarGroup>
        {avatars}
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>
    ) : (
      avatars
    );
  },

  code: ({ delayMs, group, image, badge }, formatProps) => {
    /* delayMs는 숫자 prop이므로 직접 출력 (none이면 생략 = 즉시 표시) */
    const delayAttr = delayMs === 'none' ? '' : ` delayMs={${delayMs}}`;
    const components = [
      'Avatar',
      ...(badge ? ['AvatarBadge'] : []),
      'AvatarFallback',
      ...(group ? ['AvatarGroup', 'AvatarGroupCount'] : []),
      ...(image ? ['AvatarImage'] : []),
    ];
    const importLine = `import { ${components.join(', ')} } from '@/components/ui/avatar';`;

    /* 아바타 하나: 첫 번째 사용자 값을 그대로 표시 */
    if (!group) {
      const [user] = USERS;

      return [
        importLine,
        '',
        `<Avatar${formatProps(['size'])}>`,
        ...(image ? [`  <AvatarImage src="${user.src}" alt="${user.alt}" />`] : []),
        `  <AvatarFallback${delayAttr}>${user.fallback}</AvatarFallback>`,
        ...(badge ? [`  <AvatarBadge className="${BADGE_CLASS}" />`] : []),
        '</Avatar>',
      ].join('\n');
    }

    /* 사용하지 않는 필드는 데이터에서 생략 (online이 아닌 사용자도 생략) */
    const users = USERS.map(({ src, online, ...user }) => ({
      ...(image ? { src } : {}),
      ...user,
      online: (badge && online) || undefined,
    }));

    return [
      importLine,
      '',
      ...formatDataArray('users', users),
      '',
      '<AvatarGroup>',
      '  {users.map((user) => (',
      `    <Avatar key={user.alt}${formatProps(['size'])}>`,
      ...(image ? ['      <AvatarImage src={user.src} alt={user.alt} />'] : []),
      `      <AvatarFallback${delayAttr}>{user.fallback}</AvatarFallback>`,
      ...(badge ? [`      {user.online && <AvatarBadge className="${BADGE_CLASS}" />}`] : []),
      '    </Avatar>',
      '  ))}',
      '  <AvatarGroupCount>+3</AvatarGroupCount>',
      '</AvatarGroup>',
    ].join('\n');
  },
});
