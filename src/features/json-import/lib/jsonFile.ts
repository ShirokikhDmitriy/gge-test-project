import type { VirtualTableColumn, VirtualTableRow } from '@shared/ui';

const MAX_COLUMNS = 20;
const COLUMNS_SCAN_ROWS = 100;

/** Проверяет, что выбранный файл является JSON */
export const isJsonFile = (file: File): boolean =>
  file.name.toLowerCase().endsWith('.json') || file.type === 'application/json';

/** Читает файл как текст и отдаёт прогресс чтения (0–100) */
export const readFileWithProgress = (
  file: File,
  onProgress: (percent: number) => void,
): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onprogress = (event) => {
      if (event.lengthComputable && event.total > 0) {
        onProgress(
          Math.min(99, Math.round((event.loaded / event.total) * 100)),
        );
      }
    };

    reader.onload = () => {
      onProgress(100);
      resolve(typeof reader.result === 'string' ? reader.result : '');
    };

    reader.onerror = () => reject(new Error('Не удалось прочитать файл'));
    reader.onabort = () => reject(new Error('Чтение файла прервано'));

    reader.readAsText(file);
  });

const toRow = (item: unknown): VirtualTableRow => {
  if (typeof item === 'object' && item !== null && !Array.isArray(item)) {
    return item as VirtualTableRow;
  }

  return { value: item };
};

/** Преобразует распарсенный JSON в строки таблицы */
export const normalizeJson = (data: unknown): VirtualTableRow[] => {
  if (Array.isArray(data)) {
    if (data.length === 0) {
      throw new Error('JSON-массив пуст');
    }

    return data.map(toRow);
  }

  if (typeof data === 'object' && data !== null) {
    return [toRow(data)];
  }

  throw new Error('Ожидается JSON-объект или массив объектов');
};

/** Строит колонки по ключам строк (ограничено, чтобы не раздувать таблицу) */
export const buildColumns = (rows: VirtualTableRow[]): VirtualTableColumn[] => {
  const keys = new Set<string>();

  rows.slice(0, COLUMNS_SCAN_ROWS).forEach((row) => {
    Object.keys(row).forEach((key) => keys.add(key));
  });

  return [
    { key: '__index', title: '№', width: '56px' },
    ...Array.from(keys)
      .slice(0, MAX_COLUMNS)
      .map((key) => ({ key, title: key })),
  ];
};
