# Trello SaaS - Task Board

A simple, 100% static task management application built with **Vite + React + TypeScript**. No backend, no Firebase—just you, your browser, and LocalStorage.

![Trello SaaS](https://img.shields.io/badge/Vite-React-yellow?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue?style=flat-square) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38b2ac?style=flat-square)

## ✨ Features

- ✅ **CRUD Columns**: Create, rename, delete, and reorder columns
- ✅ **CRUD Tasks**: Create, edit, delete, and move tasks between columns
- ✅ **Search & Filter**: Filter by text or by specific column
- ✅ **LocalStorage Persistence**: All data stored locally, no backend needed
- ✅ **Export/Import JSON**: Backup and restore your board
- ✅ **100% Static**: Works offline, publish anywhere (GitHub Pages, Netlify, Vercel, etc.)
- ✅ **Responsive UI**: Built with Tailwind CSS, mobile-friendly
- ✅ **TypeScript**: Full type safety
- ✅ **Hash Routing**: Works perfectly on GitHub Pages

## 🎨 Default Columns

The app comes with three default columns:
- **To Do** - Tasks to be started
- **Doing** - Tasks in progress
- **Done** - Completed tasks

You can rename, reorder, or delete these columns, and add new ones.

## 🚀 Quick Start

### Prerequisites

- Node.js 20+ and npm 10+

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/trello-saas.git
   cd trello-saas
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser:
   ```
   http://localhost:5173/
   ```

## 💻 Available Scripts

### Development
```bash
npm run dev
```
Starts the Vite dev server at `http://localhost:5173/`

### Build
```bash
npm run build
```
Builds the app for production to the `dist/` folder.

### Preview
```bash
npm run preview
```
Preview the production build locally.

### Type Check
```bash
npm run type-check
```
Run TypeScript compiler without emitting files.

### Format
```bash
npm run format
```
Format code with Prettier.

### Lint
```bash
npm run lint
```
Run ESLint (can be added later).

## 📦 Project Structure

```
trello-saas/
├── src/
│   ├── components/
│   │   ├── BoardColumn.tsx      # Column component with tasks
│   │   ├── TaskCard.tsx         # Individual task card
│   │   ├── TaskModal.tsx        # Modal for edit/create task
│   │   ├── ColumnMenu.tsx       # Dropdown menu for column actions
│   │   └── SearchFilter.tsx     # Search and filter UI
│   ├── pages/
│   │   ├── Board.tsx            # Main board page (route: /#/)
│   │   └── Settings.tsx         # Settings page (route: /#/settings)
│   ├── hooks/
│   │   └── useBoardState.ts     # Main hook for board state management
│   ├── services/
│   │   └── storage.ts           # LocalStorage persistence service
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces (Task, Column, etc.)
│   ├── utils/
│   │   └── boardReducer.ts      # useReducer logic for CRUD operations
│   ├── App.tsx                  # Main App with routing (HashRouter)
│   ├── main.tsx                 # Entry point
│   └── index.css                # Tailwind CSS + custom styles
├── index.html                   # HTML template
├── vite.config.ts               # Vite configuration (with base path for GitHub Pages)
├── tailwind.config.ts           # Tailwind CSS configuration
├── postcss.config.cjs           # PostCSS configuration
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Dependencies and scripts
└── README.md                    # You are here
```

## 🎯 Usage

### Create a Task
1. Click **"+ Add Task"** in any column
2. Enter the task title
3. (Optional) Edit to add description

### Edit a Task
1. Click **⋮** (three dots) on a task card
2. Select **Edit**
3. Update title/description in the modal
4. Click **Update**

### Move a Task
1. Click **⋮** on a task card
2. Select **Move to:** and choose a column
3. Task moves immediately

### Delete a Task
1. Click **⋮** on a task card
2. Select **Delete**
3. Confirm deletion

### Manage Columns
1. Click **⋮** on a column header
2. **Rename**: Edit the column title
3. **Delete**: Remove the column (tasks are deleted too)
4. Click **"+ Add Column"** to create a new one

### Search & Filter
- Use the **Search** input to filter tasks by title or description
- Use the **Column** dropdown to view tasks from a specific column
- Combine both for precise filtering

### Export/Import
1. Go to **Settings** (⚙️ button)
2. **Export**: Click "Download JSON" to backup your board
3. **Import**: Click "Select File to Import" and choose a previously exported JSON file
4. Confirm the import (this will replace all current data)

### Reset
1. Go to **Settings**
2. Click **Reset All Data** (removes everything and restores default columns)

## 🌐 Deploy on GitHub Pages

### Option A: GitHub Actions (Recommended)

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/trello-saas.git
   git branch -M main
   git push -u origin main
   ```

2. In GitHub:
   - Go to **Settings** → **Pages**
   - Under "Source", select **Deploy from a branch**
   - Select **Branch**: `gh-pages` → `/root`
   - Or select **GitHub Actions** (newer approach, automatic deployment)

3. The `.github/workflows/deploy.yml` file will:
   - Run on every push to `main`
   - Build the app
   - Deploy to GitHub Pages automatically

4. Your app will be live at:
   ```
   https://YOUR_USERNAME.github.io/trello-saas/
   ```

### Option B: Manual Deploy with `gh-pages` Package

1. Install `gh-pages`:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add deploy script to `package.json`:
   ```json
   "scripts": {
     "build": "tsc -b && vite build",
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

3. Run deploy:
   ```bash
   npm run deploy
   ```

4. In GitHub **Settings** → **Pages**, select **Branch**: `gh-pages`

5. Your app will be live at:
   ```
   https://YOUR_USERNAME.github.io/trello-saas/
   ```

### Important: Base Path Configuration

The `vite.config.ts` file is already configured with:
```typescript
base: '/trello-saas/',
```

This ensures assets and routes work correctly on `github.io/trello-saas/`. 

**If deploying to a different repository**, update this value:
```typescript
// For https://github.io/my-task-app/
base: '/my-task-app/',

// For custom domain (or root deployment)
base: '/',
```

## 🔧 Troubleshooting

### Assets not loading after deployment
- Check that `vite.config.ts` has the correct `base` path
- Ensure it matches your GitHub repository name
- Example: If repo is `my-project`, use `base: '/my-project/'`

### Routes returning 404 on GitHub Pages
- This is normal; the app uses **HashRouter** (`/#/settings` instead of `/settings`)
- If you see This means the routing is working correctly

### "All data disappeared"
- Check browser console for errors
- Open DevTools → Application → **LocalStorage**
- Look for key `trello_saas_board`
- If missing, data was cleared (check for reset action or storage limit)

### Export file is empty
- Ensure you have tasks/columns created
- Try refreshing the page to confirm data is saved
- Check browser DevTools → Application → LocalStorage

### Import file rejected
- Ensure the JSON file is from a valid export (not manually edited)
- Valid schema must have: `columns`, `tasks`, `columnOrder`
- Check browser console for detailed error message

## 📋 Recruitment Checklist

- ✅ **Deploy**: App is live on GitHub Pages
- ✅ **README**: Clear instructions for running locally and deploying
- ✅ **Code Organization**: Proper folder structure (components, types, services, hooks, utils)
- ✅ **Type Safety**: Full TypeScript coverage
- ✅ **State Management**: useReducer + custom hooks (no bloat)
- ✅ **Persistence**: LocalStorage with schema versioning
- ✅ **Export/Import**: JSON backup and restore functionality
- ✅ **Responsive Design**: Tailwind CSS, mobile-friendly
- ✅ **Git Commits**: Clear, meaningful commit history
- ✅ **No Backend**: 100% static, works offline
- ✅ **GitHub Actions**: CI/CD workflow included

## 🎓 Technical Stack

| Package | Version | Purpose |
|---------|---------|---------|
| **React** | 18.2.0 | UI Library |
| **React Router DOM** | 6.20.0 | Client-side routing (HashRouter) |
| **TypeScript** | 5.2.2 | Type safety |
| **Vite** | 5.0.8 | Build tool & dev server |
| **Tailwind CSS** | 3.3.6 | Styling (utility-first) |
| **PostCSS** | 8.4.32 | CSS processing |
| **Autoprefixer** | 10.4.16 | CSS vendor prefixes |

## 🛠️ Development

### Code Quality

Run type checking:
```bash
npm run type-check
```

Format code:
```bash
npm run format
```

### Adding a New Feature

1. Create a new component in `src/components/`
2. Define types in `src/types/index.ts` if needed
3. Add reducer logic in `src/utils/boardReducer.ts`
4. Use the action in your component via `useBoardState()` hook

### API for `useBoardState()`

```typescript
const { board, actions } = useBoardState()

// board: {
//   columns: Record<string, Column>
//   tasks: Record<string, Task>
//   columnOrder: string[]
//   schemaVersion: number
// }

// actions: {
//   addColumn(title: string): void
//   updateColumn(columnId: string, title: string): void
//   deleteColumn(columnId: string): void
//   reorderColumns(columnOrder: string[]): void
//   addTask(columnId: string, title: string, description?: string): string
//   updateTask(taskId: string, title: string, description: string): void
//   deleteTask(taskId: string): void
//   moveTask(taskId: string, columnId: string): void
//   resetBoard(): void
//   exportBoard(): void
//   importBoard(file: File): void
// }
```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit PRs.

## 📞 Support

For questions or issues:
1. Check the Troubleshooting section above
2. Review the code comments in `src/`
3. Check browser DevTools console for errors

---

**Built with ❤️ using React + TypeScript + Tailwind CSS**
