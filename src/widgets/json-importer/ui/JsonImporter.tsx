import { useEffect, useMemo, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@app/store';
import {
    buildColumns,
    getErrorMessage,
    loadFailed,
    loadStarted,
    processPhotos,
    resetJsonImport,
    selectJsonImport,
    useLazyGetJsonQuery,
} from '@features/json-import';
import type { ImportSource } from '@shared/config';
import { filterRowsByQuery, useDebouncedValue } from '@shared/lib';
import { Button, ProgressBar, VirtualTable } from '@shared/ui';
import './JsonImporter.css';

type JsonImporterProps = {
    source: ImportSource;
};

const SEARCH_DEBOUNCE_MS = 300;

export const JsonImporter = ({ source }: JsonImporterProps) => {
    const dispatch = useAppDispatch();
    const [triggerJson, { data, isFetching }] = useLazyGetJsonQuery();
    const { status, progress, error } = useAppSelector(selectJsonImport);
    const [search, setSearch] = useState('');
    const debouncedSearch = useDebouncedValue(search, SEARCH_DEBOUNCE_MS);

    const abortRef = useRef<(() => void) | null>(null);
    const canceledRef = useRef(false);

    const rows = useMemo(() => data ?? [], [data]);
    const columns = useMemo(() => buildColumns(rows), [rows]);
    const filteredRows = useMemo(() => filterRowsByQuery(rows, debouncedSearch), [rows, debouncedSearch]);

    const isBusy = isFetching || status === 'reading' || status === 'parsing';
    const hasSearch = debouncedSearch.trim().length > 0;

    useEffect(() => {
        canceledRef.current = true;
        abortRef.current?.();
        abortRef.current = null;
        dispatch(resetJsonImport());
        setSearch('');
    }, [source.id, dispatch]);

    const startLoading = async () => {
        canceledRef.current = false;
        setSearch('');
        dispatch(loadStarted());

        const request = triggerJson(source.url);
        abortRef.current = () => request.abort();

        try {
            const loaded = await request.unwrap();
            abortRef.current = null;

            await dispatch(processPhotos(loaded)).unwrap();
        } catch (requestError) {
            abortRef.current = null;

            if (canceledRef.current) {
                return;
            }

            dispatch(loadFailed(getErrorMessage(requestError)));
        }
    };

    const cancelLoading = () => {
        canceledRef.current = true;
        abortRef.current?.();
        abortRef.current = null;
        setSearch('');
        dispatch(resetJsonImport());
    };

    return (
        <section className="json-importer">
            <div className="json-importer__toolbar">
                <Button onClick={() => void startLoading()} disabled={isBusy}>
                    {status === 'idle' ? 'Загрузить данные' : 'Загрузить заново'}
                </Button>
                {isBusy && (
                    <Button variant="ghost" onClick={cancelLoading}>
                        Отменить
                    </Button>
                )}
                <a className="json-importer__file" href={source.url} target="_blank" rel="noreferrer" title={source.url}>
                    🔗 {source.title}
                </a>
            </div>
            {status === 'idle' && (
                <p className="json-importer__hint">
                    Источник: <code>{source.title}</code>. Поддерживается JSON-массив объектов или одиночный объект.
                </p>
            )}
            {isBusy && <ProgressBar value={progress} label={status === 'parsing' ? 'Обработка JSON' : 'Загрузка данных'} />}
            {status === 'error' && (
                <div className="json-importer__error" role="alert">
                    <span>⚠️ {error}</span>
                    <Button variant="ghost" onClick={() => dispatch(resetJsonImport())}>
                        Сбросить
                    </Button>
                </div>
            )}
            {status === 'ready' && (
                <div className="json-importer__result">
                    <div className="json-importer__search">
                        <input
                            type="search"
                            className="json-importer__search-input"
                            placeholder="Поиск по таблице"
                            aria-label="Поиск по таблице"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </div>
                    <p className="json-importer__summary">
                        {hasSearch ? (
                            <>
                                Найдено: <strong>{filteredRows.length}</strong> из {rows.length} строк.
                            </>
                        ) : (
                            <>
                                Всего строк: <strong>{rows.length}</strong>.
                            </>
                        )}{' '}
                        Одновременно видно 10 строк — прокрутите таблицу, чтобы увидеть остальные.
                    </p>
                    {hasSearch && filteredRows.length === 0 ? (
                        <p className="json-importer__empty">Ничего не найдено</p>
                    ) : (
                        <VirtualTable columns={columns} rows={filteredRows} visibleRows={10} highlight={debouncedSearch} />
                    )}
                </div>
            )}
        </section>
    );
};
