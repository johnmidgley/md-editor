// Configure marked options
marked.setOptions({
    breaks: true,
    gfm: true,
    headerIds: true,
    mangle: false
});

// Get DOM elements
const markdownInput = document.getElementById('markdownInput');
const preview = document.getElementById('preview');
const resizeHandle = document.getElementById('resizeHandle');
const editorPane = document.getElementById('editorPane');

// Function to update preview
function updatePreview() {
    const markdownText = markdownInput.value;
    
    if (markdownText.trim() === '') {
        preview.innerHTML = `
            <div class="preview-content">
                <h1>Welcome to Markdown Editor</h1>
                <p>Start typing in the editor below to see your markdown rendered here.</p>
            </div>
        `;
    } else {
        const htmlContent = marked.parse(markdownText);
        preview.innerHTML = `<div class="preview-content">${htmlContent}</div>`;
    }
}

// Listen for input events
markdownInput.addEventListener('input', updatePreview);

// Resize functionality
let isResizing = false;
let startY = 0;
let startHeight = 0;

resizeHandle.addEventListener('mousedown', (e) => {
    isResizing = true;
    startY = e.clientY;
    startHeight = editorPane.offsetHeight;
    document.body.style.cursor = 'ns-resize';
    document.body.style.userSelect = 'none';
});

document.addEventListener('mousemove', (e) => {
    if (!isResizing) return;
    
    const deltaY = startY - e.clientY;
    const newHeight = startHeight + deltaY;
    
    // Constrain height between min and max
    const minHeight = 150;
    const maxHeight = window.innerHeight * 0.8;
    
    if (newHeight >= minHeight && newHeight <= maxHeight) {
        editorPane.style.height = newHeight + 'px';
    }
});

document.addEventListener('mouseup', () => {
    if (isResizing) {
        isResizing = false;
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
    }
});

// Load saved content from localStorage on page load
window.addEventListener('load', () => {
    const savedContent = localStorage.getItem('markdownContent');
    if (savedContent) {
        markdownInput.value = savedContent;
        updatePreview();
    }
});

// Auto-save content to localStorage
markdownInput.addEventListener('input', () => {
    localStorage.setItem('markdownContent', markdownInput.value);
});

// Handle tab key in textarea
markdownInput.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        e.preventDefault();
        
        const start = markdownInput.selectionStart;
        const end = markdownInput.selectionEnd;
        const value = markdownInput.value;
        
        // Insert tab (2 spaces)
        markdownInput.value = value.substring(0, start) + '  ' + value.substring(end);
        
        // Move cursor after inserted spaces
        markdownInput.selectionStart = markdownInput.selectionEnd = start + 2;
    }
});
