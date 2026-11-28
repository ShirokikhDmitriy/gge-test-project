import { formatCellValue } from '../formatCellValue';

export const filterRowsByQuery = <T extends Record<string, unknown>>(rows: T[], query: string): T[] => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
        return rows;
    }

    return rows.filter((row) => Object.values(row).some((value) => formatCellValue(value).toLowerCase().includes(normalizedQuery)));
};
