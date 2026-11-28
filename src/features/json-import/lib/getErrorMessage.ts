type QueryErrorLike = {
    status?: number | string;
    error?: string;
};

export const getErrorMessage = (error: unknown): string => {
    if (typeof error === 'object' && error !== null) {
        const candidate = error as QueryErrorLike;

        if (typeof candidate.status === 'number') {
            return `Не удалось загрузить данные: HTTP ${candidate.status}`;
        }

        if (candidate.status === 'FETCH_ERROR') {
            return 'Не удалось загрузить данные: ошибка сети';
        }

        if (typeof candidate.error === 'string') {
            return candidate.error;
        }
    }

    return 'Не удалось загрузить данные';
};
