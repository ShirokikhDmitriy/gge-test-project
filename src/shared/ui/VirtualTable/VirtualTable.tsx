import { useEffect, useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { formatCellValue } from '@shared/lib';
import { HighlightedText } from '../HighlightedText';
import './VirtualTable.css';

export type VirtualTableColumn = {
    key: string;
    title: string;
    width?: string;
};

export type VirtualTableRow = Record<string, unknown>;

type VirtualTableProps = {
    columns: VirtualTableColumn[];
    rows: VirtualTableRow[];
    rowHeight?: number;
    visibleRows?: number;
    highlight?: string;
    formatCell?: (value: unknown) => string;
};

const HEADER_HEIGHT = 40;
const OVERSCAN = 3;

export const VirtualTable = ({ columns, rows, rowHeight = 36, visibleRows = 10, highlight, formatCell = formatCellValue }: VirtualTableProps) => {
    const viewportRef = useRef<HTMLDivElement>(null);

    const virtualizer = useVirtualizer({
        count: rows.length,
        getScrollElement: () => viewportRef.current,
        estimateSize: () => rowHeight,
        overscan: OVERSCAN,
    });

    const virtualItems = virtualizer.getVirtualItems();
    const firstIndex = virtualItems[0]?.index ?? -1;
    const lastIndex = virtualItems[virtualItems.length - 1]?.index ?? -1;

    // Фиксированные ширины: max-content у шапки и строк даёт разные сетки
    const gridTemplateColumns = columns.map((column) => column.width ?? '160px').join(' ');

    useEffect(() => {
        if (firstIndex < 0 || lastIndex < 0) {
            return;
        }

        // eslint-disable-next-line no-console
        console.log(`[VirtualTable] рендер строк ${firstIndex + 1}–${lastIndex + 1} из ${rows.length}`, rows.slice(firstIndex, lastIndex + 1));
    }, [firstIndex, lastIndex, rows]);

    return (
        <div className="virtual-table">
            <div ref={viewportRef} className="virtual-table__viewport" style={{ maxHeight: HEADER_HEIGHT + rowHeight * visibleRows }}>
                <div className="virtual-table__header" style={{ gridTemplateColumns, height: HEADER_HEIGHT }} role="row">
                    {columns.map((column) => (
                        <div key={column.key} className="virtual-table__cell virtual-table__cell--head" role="columnheader" title={column.title}>
                            {column.title}
                        </div>
                    ))}
                </div>

                <div className="virtual-table__spacer" style={{ height: virtualizer.getTotalSize() }}>
                    {virtualItems.map((virtualRow) => {
                        const row = rows[virtualRow.index] ?? {};

                        return (
                            <div
                                key={virtualRow.key}
                                className="virtual-table__row"
                                style={{
                                    gridTemplateColumns,
                                    height: virtualRow.size,
                                    transform: `translateY(${virtualRow.start}px)`,
                                }}
                                role="row">
                                {columns.map((column) => {
                                    const value = column.key === '__index' ? virtualRow.index + 1 : row[column.key];
                                    const text = formatCell(value);

                                    return (
                                        <div key={column.key} className="virtual-table__cell" role="cell" title={text}>
                                            <HighlightedText text={text} query={highlight} />
                                        </div>
                                    );
                                })}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
