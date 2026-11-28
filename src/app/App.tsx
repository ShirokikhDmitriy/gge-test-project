import { Provider } from 'react-redux';
import { Navigate, Route, Routes } from 'react-router-dom';
import { store } from '@app/store';
import { HomePage } from '@pages/home';
import { JsonImportPage } from '@pages/json-import';
import { ROUTES } from '@shared/config';
import { Sidebar } from '@widgets/sidebar';
import './App.css';

export const App = () => (
    <Provider store={store}>
        <div className="app">
            <Sidebar />
            <main className="app__content">
                <Routes>
                    <Route path={ROUTES.home} element={<HomePage />} />
                    <Route path={ROUTES.import} element={<JsonImportPage />} />
                    <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
                </Routes>
            </main>
        </div>
    </Provider>
);

export default App;
