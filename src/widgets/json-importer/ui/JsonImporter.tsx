import { useRef } from 'react';
import type { ChangeEvent } from 'react';
import { useJsonImport } from '@features/json-import';
import { Button, ProgressBar, VirtualTable } from '@shared/ui';
import './JsonImporter.css';

export const JsonImporter = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const {
    status,
    progress,
    fileName,
    error,
    rows,
    columns,
    importFile,
    reset,
  } = useJsonImport();

  const isBusy = status === 'reading' || status === 'parsing';

  const openFileDialog = () => {
    inputRef.current?.click();
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      void importFile(file);
    }

    // Позволяет выбрать тот же файл повторно
    event.target.value = '';
  };

  return (
    <section className="json-importer">
      <input
        ref={inputRef}
        type="file"
        accept=".json,application/json"
        className="json-importer__input"
        onChange={handleFileChange}
      />

      <div className="json-importer__toolbar">
        <Button onClick={openFileDialog} disabled={isBusy}>
          {status === 'idle'
            ? 'Импортировать JSON'
            : 'Импортировать другой JSON'}
        </Button>

        {fileName && (
          <span className="json-importer__file" title={fileName}>
            📄 {fileName}
          </span>
        )}
      </div>

      {status === 'idle' && (
        <p className="json-importer__hint">
          Поддерживаются файлы <code>.json</code> с массивом объектов или одним
          объектом.
        </p>
      )}

      {isBusy && (
        <ProgressBar
          value={progress}
          label={status === 'reading' ? 'Чтение файла' : 'Обработка JSON'}
        />
      )}

      {status === 'error' && (
        <div className="json-importer__error" role="alert">
          <span>⚠️ {error}</span>
          <Button variant="ghost" onClick={reset}>
            Сбросить
          </Button>
        </div>
      )}

      {status === 'ready' && (
        <div className="json-importer__result">
          <p className="json-importer__summary">
            Всего строк: <strong>{rows.length}</strong>. Одновременно видно 10
            строк — прокрутите таблицу, чтобы увидеть остальные.
          </p>
          <VirtualTable columns={columns} rows={rows} visibleRows={10} />
        </div>
      )}
    </section>
  );
};
