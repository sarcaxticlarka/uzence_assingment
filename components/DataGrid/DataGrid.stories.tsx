import React, { useState, useMemo } from 'react';
import DataGrid from '@/components/DataGrid/DataGrid';
import { ColumnSchema, RowData } from '@/components/DataGrid/types';

// Helper to generate consistent random data seeded by index
const getSeededRandom = (seed: number): number => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

// ============ SMALL GRID STORY ============
export const SmallGrid = () => {
  const columns: ColumnSchema[] = [
    { id: 'id', title: 'ID', width: 80, sortable: true },
    { id: 'name', title: 'Name', width: 200, sortable: true },
    { id: 'email', title: 'Email', width: 250, sortable: true },
  ];

  const rows: RowData[] = [
    { id: '1', name: 'Alice Johnson', email: 'alice@example.com' },
    { id: '2', name: 'Bob Smith', email: 'bob@example.com' },
    { id: '3', name: 'Charlie Brown', email: 'charlie@example.com' },
    { id: '4', name: 'Diana Prince', email: 'diana@example.com' },
    { id: '5', name: 'Eve Wilson', email: 'eve@example.com' },
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Small Grid (5 rows)</h1>
      <p className="text-sm text-gray-600 mb-4">
        Basic grid with sortable columns. Click column headers to sort; Shift+Click for multi-sort.
      </p>
      <DataGrid columns={columns} data={rows} height={300} width={800} />
    </div>
  );
};

// ============ 50K ROWS SCALE STORY ============
export const LargeGridScale = () => {
  const columns: ColumnSchema[] = [
    { id: 'id', title: 'ID', width: 100, sortable: true },
    { id: 'name', title: 'Name', width: 200, sortable: true },
    { id: 'email', title: 'Email', width: 300, sortable: true },
    { id: 'status', title: 'Status', width: 150, sortable: true },
  ];

  const rows = useMemo(() => {
    return Array.from({ length: 50000 }, (_, i) => ({
      id: String(i + 1),
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      status: i % 3 === 0 ? 'Active' : i % 3 === 1 ? 'Pending' : 'Inactive',
    }));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Large Grid (50,000 rows)</h1>
      <p className="text-sm text-gray-600 mb-4">
        This grid virtualizes rows efficiently. Scroll to see performance. Sorting is deterministic and stable.
      </p>
      <DataGrid columns={columns} data={rows} height={600} width={1200} />
    </div>
  );
};

// ============ EDITABLE GRID STORY ============
export const EditableGridStory = () => {
  const initialRows = useMemo(() => {
    return Array.from({ length: 100 }, (_, i) => ({
      id: String(i + 1),
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      score: Math.floor(getSeededRandom(i) * 100),
    }));
  }, []);

  const [rows, setRows] = useState<RowData[]>(initialRows);

  const columns: ColumnSchema[] = [
    { id: 'id', title: 'ID', width: 100, sortable: true },
    {
      id: 'name',
      title: 'Name',
      width: 200,
      sortable: true,
      editor: ({ value, onChange, onCommit, onCancel }) => (
        <input
          autoFocus
          value={String(value ?? '')}
          onChange={e => onChange(e.target.value)}
          onBlur={onCommit}
          onKeyDown={e => {
            if (e.key === 'Escape') onCancel();
            if (e.key === 'Enter') onCommit();
          }}
          className="w-full px-2 py-1 border-0 outline-none"
        />
      ),
      validator: async (value) => {
        if (String(value).length < 2) {
          return { ok: false, message: 'Name must be at least 2 characters' };
        }
        return { ok: true };
      },
    },
    {
      id: 'email',
      title: 'Email',
      width: 250,
      sortable: true,
      editor: ({ value, onChange, onCommit, onCancel }) => (
        <input
          autoFocus
          type="email"
          value={String(value ?? '')}
          onChange={e => onChange(e.target.value)}
          onBlur={onCommit}
          onKeyDown={e => {
            if (e.key === 'Escape') onCancel();
            if (e.key === 'Enter') onCommit();
          }}
          className="w-full px-2 py-1 border-0 outline-none"
        />
      ),
      validator: async (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(String(value))) {
          return { ok: false, message: 'Invalid email format' };
        }
        return { ok: true };
      },
    },
    {
      id: 'score',
      title: 'Score',
      width: 150,
      sortable: true,
      editor: ({ value, onChange, onCommit, onCancel }) => (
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
          className="w-full px-2 py-1 border-0 outline-none"
        />
      ),
      validator: async (value) => {
        const num = parseInt(String(value), 10);
        if (Number.isNaN(num) || num < 0 || num > 100) {
          return { ok: false, message: 'Score must be between 0 and 100' };
        }
        return { ok: true };
      },
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Editable Grid</h1>
      <p className="text-sm text-gray-600 mb-4">
        Double-click cells to edit (or press F2/Enter). Press Escape to cancel, Enter or blur to commit. Validators run after commit.
      </p>
      <div className="bg-blue-50 border border-blue-200 rounded p-4 mb-4 text-sm">
        <p>
          <strong>Tips:</strong> Try editing a Name (must be 2+ chars), Email (must be valid), or Score (0-100).
          Failed validations roll back the change. Use Ctrl+Z to undo edits.
        </p>
      </div>
      <DataGrid columns={columns} data={rows} height={600} width={1000} onDataChange={setRows} />
    </div>
  );
};

// ============ MULTI-SORT STORY ============
export const MultiSortStory = () => {
  const columns: ColumnSchema[] = [
    { id: 'category', title: 'Category', width: 200, sortable: true },
    { id: 'priority', title: 'Priority', width: 150, sortable: true },
    { id: 'name', title: 'Name', width: 250, sortable: true },
    { id: 'value', title: 'Value', width: 150, sortable: true },
  ];

  const rows = useMemo(() => {
    return Array.from({ length: 100 }, (_, i) => ({
      id: String(i),
      category: ['A', 'B', 'C'][i % 3],
      priority: ['High', 'Medium', 'Low'][i % 3],
      name: `Item ${i + 1}`,
      value: Math.floor(getSeededRandom(i) * 1000),
    }));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Multi-Column Sorting</h1>
      <p className="text-sm text-gray-600 mb-4">
        Click column headers to sort. Shift+Click to add secondary sorts. Sort priority is shown in parentheses.
      </p>
      <div className="bg-green-50 border border-green-200 rounded p-4 mb-4 text-sm">
        <p>
          Try this: Click Category to sort. Then Shift+Click Priority to add it as a secondary sort.
          Notice how results are grouped by Category first, then by Priority within each Category.
        </p>
      </div>
      <DataGrid columns={columns} data={rows} height={600} width={1000} />
    </div>
  );
};

// ============ KEYBOARD ACCESSIBILITY STORY ============
export const KeyboardAccessibilityStory = () => {
  const [data, setData] = useState<RowData[]>(
    Array.from({ length: 20 }, (_, i) => ({
      id: String(i),
      name: `User ${i + 1}`,
      status: i % 2 === 0 ? 'Active' : 'Inactive',
    }))
  );

  const columns: ColumnSchema[] = [
    { id: 'name', title: 'Name', width: 250, sortable: true },
    {
      id: 'status',
      title: 'Status',
      width: 200,
      sortable: true,
      editor: ({ value, onChange, onCommit, onCancel }) => (
        <select
          autoFocus
          value={String(value ?? '')}
          onChange={e => onChange(e.target.value)}
          onBlur={onCommit}
          onKeyDown={e => {
            if (e.key === 'Escape') onCancel();
            if (e.key === 'Enter') onCommit();
          }}
          className="w-full px-2 py-1 border-0"
        >
          <option>Active</option>
          <option>Inactive</option>
          <option>Pending</option>
        </select>
      ),
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Keyboard Accessibility</h1>
      <p className="text-sm text-gray-600 mb-4">Test full keyboard navigation without using the mouse.</p>
      <div className="bg-purple-50 border border-purple-200 rounded p-4 mb-4 text-sm">
        <p><strong>Keyboard shortcuts:</strong></p>
        <ul className="list-disc list-inside mt-2">
          <li>Tab: Move between cells</li>
          <li>Enter or F2: Start editing (if cell has editor)</li>
          <li>Escape: Cancel editing</li>
          <li>Ctrl+Z / Cmd+Z: Undo edit</li>
          <li>Ctrl+Y / Cmd+Shift+Z: Redo edit</li>
        </ul>
      </div>
      <DataGrid columns={columns} data={data} height={500} width={800} onDataChange={setData} />
    </div>
  );
};

// Export stories object
const storiesMeta = {
  title: 'DataGrid',
  component: DataGrid,
};

export default storiesMeta;
