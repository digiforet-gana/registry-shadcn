import { NavLink } from 'react-router';
import { registryGroups } from '@/lib/registry';
import { cn } from '@/lib/utils';

export const Sidebar = () => {
  return (
    <aside className="hidden w-60 shrink-0 border-r md:block">
      {/* 헤더 아래 화면 높이에 고정하고 사이드바 안에서만 따로 스크롤 (끝에 닿아도 본문으로 스크롤이 넘어가지 않음) */}
      <nav className="sticky top-14 flex h-[calc(100svh-3.5rem)] flex-col gap-6 overflow-y-auto overscroll-contain px-4 py-8">
        {registryGroups.map((group) => (
          <div key={group.title} className="flex flex-col gap-1">
            <p className="mb-1 px-2 text-sm font-semibold">{group.title}</p>

            {group.items.length ? (
              group.items.map((item) => (
                <NavLink
                  key={item.name}
                  to={`${group.basePath}/${item.name}`}
                  className={({ isActive }) =>
                    cn(
                      'rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                      isActive && 'bg-accent font-medium text-accent-foreground',
                    )
                  }
                >
                  {item.title ?? item.name}
                </NavLink>
              ))
            ) : (
              <p className="px-2 py-1.5 text-sm text-muted-foreground/60">준비 중입니다.</p>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
};
