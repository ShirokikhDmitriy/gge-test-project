import type { VirtualTableColumn, VirtualTableRow } from '@shared/ui';

export type JsonImportStatus =
  'idle' | 'reading' | 'parsing' | 'ready' | 'error';

export type JsonImportState = {
  status: JsonImportStatus;
  /** Прогресс чтения файла, 0–100 */
  progress: number;
  fileName: string | null;
  error: string | null;
  rows: VirtualTableRow[];
  columns: VirtualTableColumn[];
};
