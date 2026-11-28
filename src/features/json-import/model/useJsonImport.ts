import { useCallback, useState } from 'react';
import {
  buildColumns,
  isJsonFile,
  normalizeJson,
  readFileWithProgress,
} from '../lib/jsonFile';
import type { JsonImportState } from './types';

const INITIAL_STATE: JsonImportState = {
  status: 'idle',
  progress: 0,
  fileName: null,
  error: null,
  rows: [],
  columns: [],
};

const wait = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

export const useJsonImport = () => {
  const [state, setState] = useState<JsonImportState>(INITIAL_STATE);

  const reset = useCallback(() => {
    setState(INITIAL_STATE);
  }, []);

  const importFile = useCallback(async (file: File) => {
    if (!isJsonFile(file)) {
      setState({
        ...INITIAL_STATE,
        status: 'error',
        fileName: file.name,
        error:
          'Выбранный файл не является JSON. Нужен файл с расширением .json',
      });
      return;
    }

    setState({
      ...INITIAL_STATE,
      status: 'reading',
      fileName: file.name,
    });

    try {
      const text = await readFileWithProgress(file, (progress) => {
        setState((prev) =>
          prev.status === 'reading' ? { ...prev, progress } : prev,
        );
      });

      setState((prev) => ({ ...prev, status: 'parsing', progress: 100 }));

      // Даём браузеру отрисовать состояние «обработка»
      await wait(150);

      const data: unknown = JSON.parse(text);
      const rows = normalizeJson(data);

      setState({
        status: 'ready',
        progress: 100,
        fileName: file.name,
        error: null,
        rows,
        columns: buildColumns(rows),
      });
    } catch (error) {
      const message =
        error instanceof SyntaxError
          ? `Некорректный JSON: ${error.message}`
          : error instanceof Error
            ? error.message
            : 'Не удалось импортировать файл';

      setState({
        ...INITIAL_STATE,
        status: 'error',
        fileName: file.name,
        error: message,
      });
    }
  }, []);

  return { ...state, importFile, reset };
};
