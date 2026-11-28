import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from '@app/App';
import '@app/styles/index.css';

const container = document.getElementById('root');

if (!container) {
    throw new Error('Корневой элемент #root не найден');
}

createRoot(container).render(
    <StrictMode>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <App />
        </BrowserRouter>
    </StrictMode>,
);
