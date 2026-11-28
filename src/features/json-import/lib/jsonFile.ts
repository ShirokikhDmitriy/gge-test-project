import type { VirtualTableColumn, VirtualTableRow } from '@shared/ui';

const MAX_COLUMNS = 20;
const COLUMNS_SCAN_ROWS = 100;

export const CHUNK_ROWS = 500;
export const CHUNK_DELAY_MS = 1000;

export const delay = (ms: number): Promise<void> =>
    new Promise((resolve) => {
        setTimeout(resolve, ms);
    });

const toTableRow = (item: unknown): VirtualTableRow => {
    if (typeof item === 'object' && item !== null && !Array.isArray(item)) {
        return item as VirtualTableRow;
    }

    return { value: item };
};

export const normalizeToRows = (data: unknown): VirtualTableRow[] => {
    if (Array.isArray(data)) {
        if (data.length === 0) {
            throw new Error('JSON-массив пуст');
        }

        return data.map(toTableRow);
    }

    if (typeof data === 'object' && data !== null) {
        return [toTableRow(data)];
    }

    throw new Error('Ожидается JSON-объект или массив объектов');
};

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
