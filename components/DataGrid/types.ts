// Types and interfaces for DataGrid
export type CellValue = string | number | boolean | null | undefined;

export type RowData = Record<string, CellValue> & { id: string };

export type CellRendererProps = {
  value: CellValue;
  row: RowData;
  colId: string;
};

export type CellEditorProps = CellRendererProps & {
  onChange: (v: CellValue) => void;
  onCommit: () => void;
  onCancel: () => void;
};

import React from 'react';

export type CellRenderer = (props: CellRendererProps) => React.ReactNode;
export type CellEditor = (props: CellEditorProps) => React.ReactNode;

export type ValidatorResult = { ok: true } | { ok: false; message: string };
export type Validator = (value: CellValue, row: RowData) => Promise<ValidatorResult> | ValidatorResult;

export type ColumnPin = 'left' | 'right' | 'none';

export interface ColumnSchema {
  id: string;
  title: string;
  width?: number; // px default 150
  minWidth?: number;
  maxWidth?: number;
  renderer?: CellRenderer;
  editor?: CellEditor;
  validator?: Validator;
  sortable?: boolean;
  pinned?: ColumnPin;
  visible?: boolean;
  // metadata for accessibility, testing, or design tokens
  metadata?: Record<string, unknown>;
}

export interface SortDescriptor {
  columnId: string;
  direction: 'asc' | 'desc';
}

export interface GridProps {
  columns: ColumnSchema[];
  data: RowData[];
  rowHeight?: number;
  headerHeight?: number;
  height?: number; // px viewport height
  width?: number; // px viewport width
  onDataChange?: (newData: RowData[]) => void;
  // Lazy Loading
  onEndReached?: () => void;
  loading?: boolean;
  endReachedThreshold?: number; // px from bottom to trigger, default 200
}

export type UndoAction =
  | { type: 'column'; action: 'resize' | 'reorder' | 'visibility'; payload: unknown }
  | { type: 'edit'; rowId: string; colId: string; previous: CellValue };
