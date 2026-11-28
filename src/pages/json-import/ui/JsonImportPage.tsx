import { PHOTOS_SOURCE } from '@shared/config';
import { JsonImporter } from '@widgets/json-importer';
import './JsonImportPage.css';

export const JsonImportPage = () => (
    <div className="json-import-page">
        <header className="json-import-page__header">
            <h1 className="json-import-page__title">Импорт файла</h1>
            <p className="json-import-page__text">
                Загрузите данные из источника: приложение запросит JSON и покажет его в виртуализированной таблице с поиском.
            </p>
        </header>

        <JsonImporter source={PHOTOS_SOURCE} />
    </div>
);
