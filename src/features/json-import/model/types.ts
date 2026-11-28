export type JsonImportStatus = 'idle' | 'reading' | 'parsing' | 'ready' | 'error';

export type JsonImportState = {
    status: JsonImportStatus;
    progress: number;
    error: string | null;
    requestId: number;
};
