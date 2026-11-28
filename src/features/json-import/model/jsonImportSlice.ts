import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { VirtualTableRow } from '@shared/ui';
import { CHUNK_DELAY_MS, CHUNK_ROWS, delay } from '../lib/jsonFile';
import type { JsonImportState } from './types';

export const INITIAL_STATE: JsonImportState = {
    status: 'idle',
    progress: 0,
    error: null,
    requestId: 0,
};

type ThunkState = {
    jsonImport: JsonImportState;
};

export const jsonImportSlice = createSlice({
    name: 'jsonImport',
    initialState: INITIAL_STATE,
    reducers: {
        loadStarted: (state) => {
            state.status = 'reading';
            state.progress = 0;
            state.error = null;
            state.requestId += 1;
        },
        chunkProcessed: (state, action: PayloadAction<number>) => {
            state.progress = action.payload;
        },
        parsingStarted: (state) => {
            state.status = 'parsing';
            state.progress = 100;
        },
        processingFinished: (state) => {
            state.status = 'ready';
            state.progress = 100;
        },
        loadFailed: (state, action: PayloadAction<string>) => {
            state.status = 'error';
            state.progress = 0;
            state.error = action.payload;
        },
        reset: (state) => ({
            ...INITIAL_STATE,
            requestId: state.requestId + 1,
        }),
    },
});

export const { loadStarted, chunkProcessed, parsingStarted, processingFinished, loadFailed, reset: resetJsonImport } = jsonImportSlice.actions;

export const jsonImportReducer = jsonImportSlice.reducer;

export const selectJsonImport = (state: { jsonImport: JsonImportState }): JsonImportState => state.jsonImport;

export const processPhotos = createAsyncThunk<void, VirtualTableRow[], { state: ThunkState }>(
    'jsonImport/processPhotos',
    async (rows, { dispatch, getState }) => {
        const { requestId } = getState().jsonImport;
        const chunkCount = Math.max(1, Math.ceil(rows.length / CHUNK_ROWS));
        const isCurrent = () => getState().jsonImport.requestId === requestId;

        for (let index = 0; index < chunkCount; index += 1) {
            if (!isCurrent()) {
                return;
            }

            if (index > 0) {
                await delay(CHUNK_DELAY_MS);
            }

            if (!isCurrent()) {
                return;
            }

            dispatch(chunkProcessed(Math.min(99, Math.round(((index + 1) / chunkCount) * 100))));
        }

        dispatch(parsingStarted());
        await delay(150);

        if (!isCurrent()) {
            return;
        }

        dispatch(processingFinished());
    },
);
