# My Tasks — React Native Todo App

A clean, production-ready todo app built with **Expo** and **React Native**. Features a centralized design system, persistent storage, priority management, and a statistics dashboard.

---

## Features

- **Add, edit, delete tasks** with title, description, and priority
- **Priority levels** — Low, Medium, High with color-coded indicators
- **Filter tasks** — All, Active, Done
- **Search** tasks by title in real time
- **Persistent storage** — tasks survive app restarts via AsyncStorage
- **Statistics screen** — total, completed, active counts, completion rate, priority breakdown
- **Centralized design system** — all colors, spacing, typography in one file
- **Native splash screen** with app icon

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | Expo SDK 54 + React Native 0.81 |
| Navigation | Expo Router (file-based) |
| State | Zustand |
| Storage | AsyncStorage |
| Animations | React Native Reanimated |
| Icons | @expo/vector-icons (Feather, MaterialCommunityIcons) |
| Forms | React Hook Form + Zod (validation) |
| Language | TypeScript |

---

## Project Structure

```
todo-list/
├── app/
│   ├── _layout.tsx              # Root layout, splash, status bar
│   └── (tabs)/
│       ├── _layout.tsx          # Tab bar config
│       ├── index.tsx            # Tasks screen
│       └── explore.tsx          # Statistics screen
├── components/
│   ├── todo/
│   │   ├── TodoItem.tsx         # Single task card
│   │   ├── TodoModal.tsx        # Add/edit bottom sheet
│   │   ├── FilterBar.tsx        # All/Active/Done tabs
│   │   └── EmptyState.tsx       # Empty list placeholder
│   └── ui/
│       ├── Button.tsx           # Reusable button (5 variants)
│       ├── Input.tsx            # Reusable input with label/error
│       ├── Badge.tsx            # Status badge
│       ├── Card.tsx             # Surface container
│       ├── AppText.tsx          # Typography component
│       ├── Divider.tsx          # Separator
│       └── index.ts             # Barrel export
├── store/
│   └── todo-store.ts            # Zustand store + AsyncStorage
├── theme/
│   ├── tokens.ts                # Colors, spacing, typography, shadows
│   └── index.ts                 # Re-exports
├── types/
│   └── todo.ts                  # Todo, Priority, Filter types
└── assets/
    └── images/
        └── icon2.png            # App icon + splash image
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI
- Expo Go app on your phone (iOS or Android)

### Install

```bash
npm install
```

### Run

```bash
npx expo start
```

Scan the QR code with Expo Go on your phone.

### Clear cache if needed

```bash
npx expo start --clear
```

---

## Design System

All visual tokens live in `theme/tokens.ts`. Change one value to update the entire app.

```ts
// Change the primary color to rebrand the whole app
primary500: '#6366F1',  // indigo (default)
primary500: '#10B981',  // emerald green
primary500: '#F59E0B',  // amber
```

### Available tokens

| Token group | What it controls |
|---|---|
| `colors` | Semantic color aliases (primary, success, danger, etc.) |
| `palette` | Raw color values |
| `typography` | Font sizes and weights |
| `spacing` | Padding and margin scale |
| `radius` | Border radius scale |
| `shadows` | Shadow presets (sm, md, lg, primary) |
| `statusBar` | Status bar background and icon style |

### UI Components

```tsx
import { Button, Input, Badge, Card, AppText } from '@/components/ui';

// Button variants
<Button label="Add Task"  variant="primary"     onPress={fn} />
<Button label="Cancel"    variant="ghost"        onPress={fn} />
<Button label="Delete"    variant="destructive"  onPress={fn} />
<Button label="Save"      variant="secondary"    onPress={fn} loading />

// Input with icon and error
<Input label="Title" leftIcon="edit-2" error="Required" value={v} onChangeText={set} />

// Badge
<Badge label="High"   variant="danger"  />
<Badge label="Done"   variant="success" />

// Card
<Card shadow="md" padding="lg">
  <AppText variant="h2">Title</AppText>
  <AppText variant="bodySmall">Content</AppText>
</Card>

// Typography variants: h1, h2, h3, body, bodySmall, label, caption, link
<AppText variant="h1">Heading</AppText>
<AppText variant="caption" color="#999">Small text</AppText>
```

---

## State Management

The Zustand store in `store/todo-store.ts` handles all todo operations and automatically persists to AsyncStorage on every change.

```ts
const { todos, filter, addTodo, toggleTodo, deleteTodo, updateTodo, setFilter } = useTodoStore();
```

---

## Building for Production

```bash
# Install EAS CLI
npm install -g eas-cli

# Build for Android
eas build --platform android

# Build for iOS (requires Apple Developer account)
eas build --platform ios
```

---

## Author

**Alemanji Junior Thuram** — Front End Developer
