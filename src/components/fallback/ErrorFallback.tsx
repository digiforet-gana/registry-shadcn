import { Button } from '@/components/ui/button';

export const ErrorFallback = () => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4">
      <p className="text-2xl font-bold">문제가 발생했습니다.</p>
      <p className="text-muted-foreground">잠시 후 다시 시도해주세요.</p>
      <Button type="button" variant="outline" onClick={() => window.location.reload()}>
        새로고침
      </Button>
    </div>
  );
};
