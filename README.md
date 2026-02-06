# DataGridPro - High-Performance React Data Grid

A production-grade, highly performant Data Grid component built from scratch using **React**, **TypeScript**, and **Tailwind CSS**. Designed for speed, accessibility, and a premium user experience.

![DataGrid Preview](public/grid-preview.png)

## 🚀 Key Features

### Core Performance
-   **Virtualization**: Efficiently renders 50,000+ rows and columns using windowing techniques (row and column virtualization) to maintain 60 FPS scrolling.
-   **Lazy Loading / Infinite Scroll**: Supports on-demand data fetching with `onEndReached` callback and skeleton loading states.

### User Interaction
-   **Keyboard Navigation**: Full keyboard control mimicking Excel/Numbers.
    -   `Arrow Keys`: Navigate cells.
    -   `Enter` / `F2`: Start editing.
    -   `Esc`: Cancel edit / Reset focus.
    -   `Tab`: Navigate cells sequentially.
    -   `Cmd/Ctrl + Z`: Undo.
-   **Editing**: In-cell editing with optimistic UI updates, proper validation hooks, and undo/redo stack.
-   **Sorting**: Multi-column sorting support with priority indicators.
-   **Column Features**:
    -   **Pinning**: Freeze columns to the left or right.
    -   **Resizing**: Drag-to-resize columns.

### UI & Accessibility
-   **Premium Design**: Modern aesthetic with glassmorphism, subtle animations, and clean typography.
-   **Accessibility**: Built with ARIA grid roles (`grid`, `row`, `gridcell`, `columnheader`) and proper focus management (roving focus style).
-   **Responsive**: Adaptive layout with customizable dimensions.

## 🛠 Tech Stack

-   **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Component Dev**: [Storybook](https://storybook.js.org/)

## 🏃‍♂️ Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) to see the Landing Page with the Live Demo.

3.  **Run Storybook**:
    ```bash
    npm run storybook
    ```
    View isolated component stories and edge case tests.

## 📂 Project Structure

```
.
├── app/                    # Next.js App Router pages
│   └── page.tsx            # Premium Landing Page with Demo
├── components/
│   └── DataGrid/           # Core Data Grid Module
│       ├── DataGrid.tsx    # Main Component
│       ├── types.ts        # Type Definitions
│       └── DataGrid.stories.tsx # Storybook Files
├── public/                 # Static assets
└── README.md               # Project Documentation
```

## 🧩 Usage Example

```tsx
import DataGrid from '@/components/DataGrid/DataGrid';

<DataGrid
  columns={[
    { id: 'name', title: 'Name', width: 200, pinned: 'left' },
    { id: 'role', title: 'Role', width: 150 },
    { id: 'status', title: 'Status', width: 100 }
  ]}
  data={myData}
  height={600}
  width={1000}
  onEndReached={loadMoreData}
  loading={isFetching}
/>
```

---
Developed by [Your Name/Team]
