import { getInstallCommand, getNamespaceInstallCommand } from '@/lib/registry';

export const InstallationCode = ({ name }: { name: string }) => {
  return (
    <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-sm">
      <code>
        <span className="text-muted-foreground"># URL</span>
        {`\n${getInstallCommand(name)}\n\n`}
        <span className="text-muted-foreground">
          # Namespace (설치할 프로젝트의 components.json에 레지스트리 등록 필요)
        </span>
        {`\n${getNamespaceInstallCommand(name)}`}
      </code>
    </pre>
  );
};
