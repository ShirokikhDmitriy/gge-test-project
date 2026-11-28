import { useState } from 'react';
import type { UIEvent } from 'react';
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
  /** Высота одной строки в пикселях */
  rowHeight?: number;
  /** Сколько строк видно одновременно */
  visibleRows?: number;
  formatCell?: (value: unknown) => string;
};

const HEADER_HEIGHT = 40;
const OVERSCAN = 3;

const defaultFormatCell = (value: unknown): string => {
  if (value === null || value === undefined) {
    return '—';
  }
  if (typeof value === 'object') {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }
  return String(value);
};

/**
 * Таблица с виртуализацией: в DOM рендерятся только видимые строки (+ запас),
 * поэтому даже большие JSON-массивы отображаются без просадок.
 */
export const VirtualTable = ({
  columns,
  rows,
  rowHeight = 36,
  visibleRows = 10,
  formatCell = defaultFormatCell,
}: VirtualTableProps) => {
  const [scrollTop, setScrollTop] = useState(0);

  const gridTemplateColumns = columns
    .map((column) => column.width ?? 'minmax(120px, 1fr)')
    .join(' ');

  const offset = Math.max(0, scrollTop - HEADER_HEIGHT);
  const startIndex = Math.max(0, Math.floor(offset / rowHeight) - OVERSCAN);
  const endIndex = Math.min(
    rows.length,
    startIndex + visibleRows + OVERSCAN * 2,
  );
  const visibleRowsSlice = rows.slice(startIndex, endIndex);

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    setScrollTop(event.currentTarget.scrollTop);
  };

  return (
    <div className="virtual-table">
      <div
        className="virtual-table__viewport"
        style={{ maxHeight: HEADER_HEIGHT + rowHeight * visibleRows }}
        onScroll={handleScroll}
      >
        <div
          className="virtual-table__header"
          style={{ gridTemplateColumns, height: HEADER_HEIGHT }}
          role="row"
        >
          {columns.map((column) => (
            <div
              key={column.key}
              className="virtual-table__cell virtual-table__cell--head"
              role="columnheader"
              title={column.title}
            >
              {column.title}
            </div>
          ))}
        </div>

        <div
          className="virtual-table__spacer"
          style={{ height: rows.length * rowHeight }}
        >
          <div
            className="virtual-table__window"
            style={{ transform: `translateY(${startIndex * rowHeight}px)` }}
          >
            {visibleRowsSlice.map((row, sliceIndex) => {
              const rowIndex = startIndex + sliceIndex;

              return (
                <div
                  key={rowIndex}
                  className="virtual-table__row"
                  style={{ gridTemplateColumns, height: rowHeight }}
                  role="row"
                >
                  {columns.map((column) => {
                    const value =
                      column.key === '__index' ? rowIndex + 1 : row[column.key];
                    const text = formatCell(value);

                    return (
                      <div
                        key={column.key}
                        className="virtual-table__cell"
                        role="cell"
                        title={text}
                      >
                        {text}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
