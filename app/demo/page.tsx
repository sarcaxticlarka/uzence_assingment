'use client';

import React, { useState, useMemo } from 'react';
import { DataGrid } from '@/components/DataGrid/DataGrid';
import { ColumnSchema, RowData, CellValue } from '@/components/DataGrid/types';

const getSeededRandom = (seed: number): number => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

const NAMES = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Henry', 'Ivy', 'Jack'];
const DEPARTMENTS = ['Engineering', 'Design', 'Marketing', 'Sales', 'Support', 'HR', 'Finance'];
const STATUSES = ['Active', 'Inactive', 'On Leave'];

function TextEditor({ value, onChange, onCommit, onCancel }: {
  value: CellValue;
  onChange: (v: CellValue) => void;
  onCommit: () => void;
  onCancel: () => void;
}) {
  return (
    <input
      autoFocus
      value={String(value ?? '')}
      onChange={e => onChange(e.target.value)}
      onBlur={onCommit}
      onKeyDown={e => {
        if (e.key === 'Escape') onCancel();
        if (e.key === 'Enter') onCommit();
      }}
      className="w-full h-full px-2 py-1 border-0 outline-none bg-blue-50"
    />
  );
}

function NumberEditor({ value, onChange, onCommit, onCancel }: {
  value: CellValue;
  onChange: (v: CellValue) => void;
  onCommit: () => void;
  onCancel: () => void;
}) {
  return (
    <input
      autoFocus
      type="number"
      min="0"
      max="100"
      value={String(value ?? '')}
      onChange={e => onChange(e.target.value ? parseInt(e.target.value, 10) : null)}
      onBlur={onCommit}
      onKeyDown={e => {
        if (e.key === 'Escape') onCancel();
        if (e.key === 'Enter') onCommit();
      }}
      className="w-full h-full px-2 py-1 border-0 outline-none bg-blue-50"
    />
  );
}

export default function DemoPage() {
  const [rowCount, setRowCount] = useState(50000);
  const [activeTab, setActiveTab] = useState<'basic' | 'editable' | 'pinned'>('basic');

  // Generate data once using seeded random
  const generateRows = useMemo(() => {
    return (count: number): RowData[] =>
      Array.from({ length: count }, (_, i) => ({
        id: String(i + 1),
        name: `${NAMES[i % NAMES.length]} ${String.fromCharCode(65 + (i % 26))}`,
        email: `user${i + 1}@company.com`,
        department: DEPARTMENTS[Math.floor(getSeededRandom(i * 3) * DEPARTMENTS.length)],
        score: Math.floor(getSeededRandom(i * 7) * 100),
        status: STATUSES[Math.floor(getSeededRandom(i * 11) * STATUSES.length)],
        salary: Math.floor(getSeededRandom(i * 13) * 150000) + 50000,
      }));
  }, []);

  const rows = useMemo(() => generateRows(rowCount), [generateRows, rowCount]);
  const [data, setData] = useState<RowData[]>(rows);

  // Update data when row count changes
  React.useEffect(() => {
    setData(rows);
  }, [rows]);

  // ===== BASIC COLUMNS =====
  const basicColumns: ColumnSchema[] = useMemo(() => [
    { id: 'id', title: 'ID', width: 80, sortable: true },
    { id: 'name', title: 'Name', width: 200, sortable: true },
    { id: 'email', title: 'Email', width: 280, sortable: true },
    { id: 'department', title: 'Department', width: 180, sortable: true },
    { id: 'score', title: 'Score', width: 120, sortable: true },
    { id: 'status', title: 'Status', width: 140, sortable: true },
    { id: 'salary', title: 'Salary', width: 150, sortable: true },
  ], []);

  // ===== EDITABLE COLUMNS =====
  const editableColumns: ColumnSchema[] = useMemo(() => [
    { id: 'id', title: 'ID', width: 80, sortable: true },
    {
      id: 'name', title: 'Name', width: 200, sortable: true,
      editor: (props) => <TextEditor {...props} />,
      validator: async (value) => {
        const s = String(value);
        if (s.length < 2) return { ok: false, message: 'Name must be at least 2 characters' };
        return { ok: true };
      },
    },
    {
      id: 'email', title: 'Email', width: 280, sortable: true,
      editor: (props) => <TextEditor {...props} />,
      validator: async (value) => {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value))) {
          return { ok: false, message: 'Invalid email format' };
        }
        return { ok: true };
      },
    },
    { id: 'department', title: 'Department', width: 180, sortable: true },
    {
      id: 'score', title: 'Score', width: 120, sortable: true,
      editor: (props) => <NumberEditor {...props} />,
      validator: async (value) => {
        const n = Number(value);
        if (Number.isNaN(n) || n < 0 || n > 100) return { ok: false, message: 'Score must be 0-100' };
        return { ok: true };
      },
    },
    { id: 'status', title: 'Status', width: 140, sortable: true },
    { id: 'salary', title: 'Salary', width: 150, sortable: true },
  ], []);

  // ===== PINNED COLUMNS =====
  const pinnedColumns: ColumnSchema[] = useMemo(() => [
    { id: 'id', title: 'ID', width: 80, sortable: true, pinned: 'left' as const },
    { id: 'name', title: 'Name', width: 200, sortable: true, pinned: 'left' as const },
    { id: 'email', title: 'Email', width: 280, sortable: true },
    { id: 'department', title: 'Department', width: 180, sortable: true },
    { id: 'score', title: 'Score', width: 120, sortable: true },
    { id: 'salary', title: 'Salary', width: 150, sortable: true },
    { id: 'status', title: 'Status', width: 140, sortable: true, pinned: 'right' as const },
  ], []);

  const activeColumns = activeTab === 'editable' ? editableColumns : activeTab === 'pinned' ? pinnedColumns : basicColumns;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-6">
        <h1 className="text-3xl font-bold text-gray-900">Advanced Data Grid</h1>
        <p className="text-gray-600 mt-1">
          Production-grade virtualized data grid — zero third-party table libraries
        </p>
      </header>

      <main className="px-8 py-6 max-w-[1400px] mx-auto">
        {/* Controls */}
        <div className="flex items-center justify-between mb-6">
          {/* Tabs */}
          <div className="flex gap-1 bg-gray-200 rounded-lg p-1">
            {(['basic', 'editable', 'pinned'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab === 'basic' ? '📊 Basic Grid' : tab === 'editable' ? '✏️ Editable' : '📌 Pinned Columns'}
              </button>
            ))}
          </div>

          {/* Row count selector */}
          <div className="flex items-center gap-3">
            <label className="text-sm text-gray-600 font-medium">Rows:</label>
            <select
              value={rowCount}
              onChange={e => setRowCount(parseInt(e.target.value, 10))}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
            >
              <option value={100}>100</option>
              <option value={1000}>1,000</option>
              <option value={10000}>10,000</option>
              <option value={50000}>50,000</option>
              <option value={100000}>100,000</option>
            </select>
          </div>
        </div>

        {/* Feature Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          {activeTab === 'basic' && (
            <div className="text-sm text-blue-800">
              <strong>Basic Grid:</strong> Click column headers to sort. Shift+Click for multi-column sort.
              Drag column header edges to resize. Scroll to see virtualized {rowCount.toLocaleString()} rows at 60 FPS.
            </div>
          )}
          {activeTab === 'editable' && (
            <div className="text-sm text-blue-800">
              <strong>Editable Grid:</strong> Double-click (or press F2/Enter) on Name, Email, or Score to edit.
              Validators run after commit. Invalid edits roll back with an error. Press Ctrl+Z / Cmd+Z to undo.
            </div>
          )}
          {activeTab === 'pinned' && (
            <div className="text-sm text-blue-800">
              <strong>Pinned Columns:</strong> ID and Name are pinned left; Status is pinned right.
              Scroll horizontally to see pinned columns stay fixed while middle columns scroll.
            </div>
          )}
        </div>

        {/* Keyboard Shortcuts */}
        <details className="mb-6">
          <summary className="text-sm font-medium text-gray-700 cursor-pointer hover:text-gray-900">
            ⌨️ Keyboard Shortcuts
          </summary>
          <div className="mt-2 bg-white border border-gray-200 rounded-lg p-4 grid grid-cols-2 gap-2 text-sm">
            <div><kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Enter</kbd> / <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">F2</kbd> — Start editing</div>
            <div><kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Escape</kbd> — Cancel editing</div>
            <div><kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Ctrl+Z</kbd> — Undo</div>
            <div><kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Ctrl+Y</kbd> / <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Ctrl+Shift+Z</kbd> — Redo</div>
            <div><kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Tab</kbd> — Navigate cells</div>
            <div><kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Shift+Click</kbd> header — Multi-sort</div>
          </div>
        </details>

        {/* Grid */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <DataGrid
            columns={activeColumns}
            data={data}
            height={600}
            width={1350}
            onDataChange={setData}
          />
        </div>

        {/* Stats */}
        <div className="mt-4 flex gap-6 text-xs text-gray-500">
          <span>Rows: {rowCount.toLocaleString()}</span>
          <span>Columns: {activeColumns.length}</span>
          <span>Virtualized: ✅</span>
          <span>ARIA Grid: ✅</span>
        </div>
      </main>
    </div>
  );
}
