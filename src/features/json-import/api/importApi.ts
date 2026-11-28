import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { VirtualTableRow } from '@shared/ui';
import { normalizeToRows } from '../lib/jsonFile';

export const importApi = createApi({
    reducerPath: 'importApi',
    baseQuery: fetchBaseQuery(),
    endpoints: (builder) => ({
        getJson: builder.query<VirtualTableRow[], string>({
            query: (url) => ({ url, method: 'GET' }),
            transformResponse: (response: unknown) => normalizeToRows(response),
        }),
    }),
});

export const { useGetJsonQuery, useLazyGetJsonQuery } = importApi;
