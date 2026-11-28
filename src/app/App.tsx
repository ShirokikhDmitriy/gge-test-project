import { useState } from 'react';
import { Provider } from 'react-redux';
import { store } from '@app/store';
import { HomePage } from '@pages/home';
import { JsonImportPage } from '@pages/json-import';
import type { PageId } from '@shared/config';
import { Sidebar } from '@widgets/sidebar';
import './App.css';

export const App = () => {
    const [page, setPage] = useState<PageId>('home');

    return (
        <Provider store={store}>
            <div className="app">
                <Sidebar activePage={page} onNavigate={setPage} />
                <main className="app__content">{page === 'home' ? <HomePage /> : <JsonImportPage />}</main>
            </div>
        </Provider>
    );
};

export default App;
