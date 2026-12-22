import { ErrorBoundaryOutlet } from './ErrorBoundaryOutlet';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

export const PageLayout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex min-w-0 flex-1 flex-col px-4 py-8 md:px-8">
          <ErrorBoundaryOutlet />
        </main>
      </div>
    </div>
  );
};
