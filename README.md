# Markdown Editor

A beautiful, real-time markdown editor with live preview and LaTeX support. Features a two-pane layout with an auto-scrolling preview and a fixed bottom editor.

## Features

### 🎨 Two-Pane Layout
- **Top Pane**: Flexibly grows with rendered HTML content
- **Bottom Pane**: Fixed at bottom of viewport with adjustable height
- **Resize Handle**: Drag to adjust editor height between 150px and 80% of viewport

### ✨ Live Preview
- Real-time markdown rendering as you type
- Powered by [marked.js](https://marked.js.org/) for fast parsing
- Beautiful styling for all markdown elements

### 📍 Smart Cursor Tracking
- Visual indicator shows which preview element corresponds to your cursor position
- Animated pencil icon (✎) marks the active section
- Auto-scrolls to keep edited content vertically centered
- Special handling for code blocks to maintain visibility

### 📐 LaTeX Support
- Render mathematical equations using [KaTeX](https://katex.org/)
- Use code blocks with `latex` language tag
- Display mode for beautiful, centered equations
- Error handling with clear error messages

### 💾 Auto-Save
- Content automatically saved to browser's localStorage
- Persists between page refreshes
- Never lose your work

### ⌨️ Enhanced Editing
- Tab key support (inserts 2 spaces)
- Dark theme editor with syntax-friendly colors
- Large, readable font in editor
- Smooth scrolling and transitions

## Getting Started

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start typing!

No build process or dependencies to install - everything runs in the browser.

### File Structure

```
md-editor/
├── index.html    # Main HTML structure
├── style.css     # All styling and themes
├── script.js     # Markdown parsing and interactivity
└── README.md     # This file
```

## Usage

### Basic Markdown

Type standard markdown in the bottom editor pane:

```markdown
# Heading 1
## Heading 2
### Heading 3

**bold text**
*italic text*

- List item 1
- List item 2

1. Numbered item
2. Another item

[Link text](https://example.com)

`inline code`
```

### Code Blocks

Use triple backticks for code blocks:

```markdown
```javascript
function hello() {
  console.log("Hello, world!");
}
```
```

### LaTeX Math

Use code blocks with `latex` language tag:

```markdown
```latex
E = mc^2
```

```latex
\frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
```

```latex
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
```

```latex
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}
```

```latex
\begin{bmatrix}
a & b \\
c & d
\end{bmatrix}
```
```

### Resizing the Editor

1. Hover over the gray bar between the preview and editor panes
2. The bar will turn blue
3. Click and drag up or down to adjust editor height
4. Release to set the new size

### Cursor Tracking

As you type or move your cursor in the editor:
- The corresponding section in the preview is highlighted with a light blue background
- A blue left border and pencil icon (✎) marks the active element
- The page auto-scrolls to keep the highlighted section centered
- Code blocks get a blue border instead to maintain text visibility

## Keyboard Shortcuts

- **Tab**: Insert 2 spaces (for indentation)
- **Standard text editing shortcuts**: All work as expected (Ctrl/Cmd+C, V, Z, etc.)

## Styling

### Preview Pane
- Clean, readable typography
- Max-width content for optimal reading
- Syntax-highlighted code blocks
- Beautiful headings with underlines
- Styled tables, blockquotes, and lists

### Editor Pane
- Dark theme (#2c3e50 background)
- Light text (#ecf0f1) for reduced eye strain
- Monospace font (Courier New)
- Comfortable line height (1.6)

## Browser Compatibility

Works in all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

Requires JavaScript enabled and localStorage support for auto-save feature.

## Technical Details

### Dependencies (CDN)
- **marked.js** (v5+): Markdown parsing
- **KaTeX** (v0.16.9): LaTeX rendering

### Storage
- Uses browser's localStorage to persist content
- Key: `markdownContent`
- Automatically saves on every input change

### Performance
- Efficient DOM updates
- Smooth scrolling animations
- Optimized rendering for large documents

## License

Free to use and modify for personal and commercial projects.

## Credits

Built with:
- [marked.js](https://marked.js.org/) - Markdown parser
- [KaTeX](https://katex.org/) - LaTeX math rendering
