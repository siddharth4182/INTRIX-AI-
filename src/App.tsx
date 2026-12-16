import { useHashRoute } from '@/lib/router';
import { Navbar, Footer } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';
import { DesignerPage } from '@/pages/DesignerPage';
import { StylesPage } from '@/pages/StylesPage';
import { BudgetPage } from '@/pages/BudgetPage';
import { StorePage } from '@/pages/StorePage';
import { AssistantPage } from '@/pages/AssistantPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { AboutPage } from '@/pages/AboutPage';

function App() {
  const route = useHashRoute();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar active={route} />
      <main className="flex-1">
        {route === 'home' && <HomePage />}
        {route === 'designer' && <DesignerPage />}
        {route === 'styles' && <StylesPage />}
        {route === 'budget' && <BudgetPage />}
        {route === 'store' && <StorePage />}
        {route === 'assistant' && <AssistantPage />}
        {route === 'projects' && <ProjectsPage />}
        {route === 'about' && <AboutPage />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
