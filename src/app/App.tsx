import { useState } from 'react';
import { HomePage } from '@pages/home';
import { JsonImportPage } from '@pages/json-import';
import type { PageId } from '@shared/config';
import { Sidebar } from '@widgets/sidebar';
import './App.css';

/**
 * Корневой компонент приложения: layout с сайдбаром и переключение страниц.
 * Здесь же подключаются провайдеры (router, store, theme).
 */
export const App = () => {
  const [page, setPage] = useState<PageId>('home');

  return (
    <div className="app">
      <Sidebar activePage={page} onNavigate={setPage} />

      <main className="app__content">
        {page === 'home' ? <HomePage /> : <JsonImportPage />}
      </main>
    </div>
  );
};

export default App;
