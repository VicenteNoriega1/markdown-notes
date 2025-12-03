# Planning Guide

A focused note-taking application that enables users to capture, organize, and search through markdown-formatted notes with an elegant and distraction-free interface.

**Experience Qualities**:
1. **Calm** - The interface should feel peaceful and uncluttered, allowing users to focus on their thoughts without visual noise or distraction.
2. **Efficient** - Notes should be instantly accessible, with fast search and seamless transitions between viewing and editing modes.
3. **Trustworthy** - Users should feel confident their notes are safely stored and always available, with clear visual feedback for all actions.

**Complexity Level**: Light Application (multiple features with basic state)
  - The app handles note creation, editing, deletion, and search with persistent storage, but maintains a focused scope without complex user accounts or collaboration features.

## Essential Features

### Note Creation & Editing
- **Functionality**: Users can create new notes with markdown content and edit existing notes
- **Purpose**: Core functionality that enables users to capture and refine their thoughts
- **Trigger**: Click "New Note" button or select an existing note
- **Progression**: Click new note → Enter title and content → Auto-saves as you type → Note appears in list
- **Success criteria**: Notes persist between sessions, markdown renders correctly, no data loss during editing

### Markdown Preview
- **Functionality**: Real-time preview of markdown-formatted text with proper rendering of headings, lists, links, code blocks, etc.
- **Purpose**: Allows users to see formatted output while maintaining the simplicity of plain text editing
- **Trigger**: Markdown content is automatically rendered in view mode
- **Progression**: Type markdown syntax → Switch to preview/view mode → See formatted output → Toggle back to edit
- **Success criteria**: All common markdown elements render correctly, preview updates smoothly

### Search & Filter
- **Functionality**: Instant search across note titles and content with real-time filtering
- **Purpose**: Enables quick retrieval of notes from a growing collection
- **Trigger**: Type in search input field
- **Progression**: Click search → Type query → Results filter instantly → Click result to open note → Clear search to see all notes
- **Success criteria**: Search is case-insensitive, highlights matching notes, performs quickly even with many notes

### Note Management
- **Functionality**: Delete notes, view note metadata (created/modified dates), organize by recency
- **Purpose**: Maintain a clean, organized collection of notes
- **Trigger**: Click delete button on note
- **Progression**: Select note → Click delete icon → Confirm deletion → Note removed from list
- **Success criteria**: Deletions are permanent, list updates immediately, no orphaned data

## Edge Case Handling

- **Empty States**: Show welcoming message with clear call-to-action when no notes exist or search returns no results
- **Long Content**: Implement scrolling for long notes without breaking layout, truncate preview text in list
- **Rapid Typing**: Debounce auto-save to prevent excessive storage operations while maintaining data safety
- **Special Characters**: Properly escape and render markdown special characters, handle unicode content
- **Duplicate Titles**: Allow multiple notes with same title, differentiate by timestamp or content preview

## Design Direction

The design should feel like a refined digital notebook—clean, focused, and calming with a minimal interface that fades away to let content take center stage. It should evoke the simplicity of a well-made paper notebook translated to the digital realm, with subtle sophistication in typography and spacing.

## Color Selection

Analogous (adjacent colors on the color wheel) - A warm, sophisticated palette using deep amber tones that feel inviting and focused, reminiscent of aged paper and warm reading light, creating a comfortable environment for writing and thinking.

- **Primary Color**: Rich amber `oklch(0.45 0.15 65)` - Communicates warmth and focus, used for primary actions and active states
- **Secondary Colors**: Soft cream `oklch(0.96 0.02 75)` for cards and subtle backgrounds; deep brown `oklch(0.25 0.05 60)` for supporting elements
- **Accent Color**: Bright amber `oklch(0.70 0.18 70)` - Draws attention to active note, selected state, and important interactive elements
- **Foreground/Background Pairings**: 
  - Background (Warm White oklch(0.98 0.01 75)): Dark brown text `oklch(0.20 0.05 60)` - Ratio 13.2:1 ✓
  - Card (Soft Cream oklch(0.96 0.02 75)): Dark brown text `oklch(0.20 0.05 60)` - Ratio 12.8:1 ✓
  - Primary (Rich Amber oklch(0.45 0.15 65)): White text `oklch(0.98 0.01 75)` - Ratio 6.1:1 ✓
  - Secondary (Light Amber oklch(0.92 0.04 70)): Dark brown text `oklch(0.20 0.05 60)` - Ratio 11.5:1 ✓
  - Accent (Bright Amber oklch(0.70 0.18 70)): Dark brown text `oklch(0.20 0.05 60)` - Ratio 5.2:1 ✓
  - Muted (Pale Amber oklch(0.94 0.03 72)): Medium brown text `oklch(0.45 0.08 58)` - Ratio 5.8:1 ✓

## Font Selection

The typeface should feel literary and readable with a touch of personality—warm and approachable without being casual, professional without being corporate, perfect for extended reading and writing sessions.

**Primary Font**: Inter for UI elements and note titles (clean, modern, excellent at all sizes)
**Secondary Font**: Georgia for note content (classic serif that enhances readability for long-form text)

- **Typographic Hierarchy**:
  - H1 (App Title): Inter SemiBold / 24px / -0.02em letter spacing / 1.2 line height
  - H2 (Note Title in Editor): Georgia Bold / 28px / -0.01em letter spacing / 1.3 line height
  - H3 (Sidebar Section): Inter Medium / 13px / 0.02em letter spacing / 1.4 line height
  - Body (Note Content): Georgia Regular / 16px / normal spacing / 1.6 line height
  - Small (Metadata): Inter Regular / 13px / normal spacing / 1.4 line height
  - Code: SF Mono / 14px / monospace / 1.5 line height

## Animations

Animations should be whisper-quiet—barely perceptible transitions that guide the eye and provide subtle feedback without drawing attention to themselves, creating a sense of fluidity and polish.

- **Purposeful Meaning**: Gentle fades and slides communicate hierarchy and state changes; the interface should feel like turning pages in a well-made book
- **Hierarchy of Movement**: Note selection and content loading deserve smooth transitions; button hovers need only minimal feedback; search filtering should feel instant

**Key Animations**:
- Note selection: 200ms ease-out with subtle scale (1.0 → 0.995) and opacity shift
- Note list filtering: 150ms fade for smooth appearance/disappearance
- Editor/preview toggle: 250ms ease-in-out with content crossfade
- Button hover: 100ms ease for subtle color shift
- Delete confirmation: 200ms ease with gentle slide-out

## Component Selection

- **Components**: 
  - `Card` for note list items with custom hover states
  - `Input` for search bar with custom styling to match theme
  - `Textarea` for note editing with auto-resize
  - `Button` with ghost and default variants for actions
  - `ScrollArea` for note list and content areas
  - `AlertDialog` for delete confirmation
  - `Separator` for visual division between sections
  
- **Customizations**: 
  - Custom markdown renderer using the `marked` library
  - Two-column layout with resizable panels using `react-resizable-panels`
  - Custom note card component with metadata display
  - Search highlight component for matching text

- **States**: 
  - Note cards: default, hover (subtle scale + shadow), selected (accent border + background tint)
  - Buttons: default, hover (brightness shift), active (slight scale), disabled (reduced opacity)
  - Input: default (subtle border), focus (accent ring), filled (slightly darker background)
  - Edit mode toggle: clear visual indicator showing current mode

- **Icon Selection**: 
  - `MagnifyingGlass` for search
  - `Plus` for new note
  - `Trash` for delete
  - `PencilSimple` for edit mode
  - `Eye` for preview mode
  - `Note` for empty state

- **Spacing**: 
  - Container padding: `p-6` (24px)
  - Card gaps: `gap-3` (12px)
  - Section spacing: `space-y-4` (16px)
  - Inline elements: `gap-2` (8px)
  - Generous whitespace in editor: `p-8` (32px)

- **Mobile**: 
  - Single column layout on mobile with slide-in drawer for note list
  - Search moves to top on mobile
  - Larger touch targets (min 44px)
  - Simplified header with hamburger menu
  - Full-screen editor on mobile for focus
