# SiteGenius AI

## Current State
- Home page with prompt input, generates HTML, shows preview inline
- Dashboard page with project list, "New Project" goes to home
- EditorPage has a left sidebar (sections list) + right iframe preview
- No chat history in the editor

## Requested Changes (Diff)

### Add
- Lovable-style split-screen editor:
  - Left panel: full chat message history (user + AI bubbles) + bottom prompt input
  - Right panel: live HTML preview iframe with toolbar
- Support for `/editor/new` route -- empty project creation flow via split-screen
- Chat messages tracked in local state (array of user/AI message objects)
- First AI message shows generated HTML on initial load of existing project

### Modify
- EditorPage: Replace sections sidebar with chat panel on left; keep preview on right
- DashboardPage: "New Project" button navigates to `/editor/new` instead of home
- App.tsx: no route changes needed (handle `projectId === "new"` in EditorPage)

### Remove
- Sections sidebar from EditorPage
- Old inline preview on HomePage (keep home page but route to editor for generation)

## Implementation Plan
1. Rewrite EditorPage with Lovable-style split screen
   - Left: sticky header, scrollable chat messages, fixed bottom input box
   - Right: top toolbar (title, desktop/mobile toggle, export), live iframe preview
   - Handle `projectId === "new"` -- show empty state, generate on first prompt
   - On existing projects: populate first chat message from stored prompt+HTML
2. Update DashboardPage: "New Project" -> navigate to `/editor/new`
