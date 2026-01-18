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

// Function to render LaTeX blocks
function renderLatexBlocks(html) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    
    // Find all code blocks
    const codeBlocks = doc.querySelectorAll('pre code');
    
    codeBlocks.forEach(codeBlock => {
        const classes = codeBlock.className;
        
        // Check if it's a latex code block
        if (classes.includes('language-latex')) {
            const latexCode = codeBlock.textContent;
            const preElement = codeBlock.parentElement;
            
            // Create a div for the rendered LaTeX
            const latexDiv = doc.createElement('div');
            latexDiv.className = 'latex-block';
            
            try {
                // Render the LaTeX
                katex.render(latexCode, latexDiv, {
                    displayMode: true,
                    throwOnError: false,
                    errorColor: '#cc0000',
                    trust: true
                });
                
                // Replace the pre element with the rendered LaTeX
                preElement.replaceWith(latexDiv);
            } catch (e) {
                // If rendering fails, show error
                latexDiv.innerHTML = `<span style="color: #cc0000;">LaTeX Error: ${e.message}</span>`;
                preElement.replaceWith(latexDiv);
            }
        }
    });
    
    return doc.body.innerHTML;
}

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
        let htmlContent = marked.parse(markdownText);
        htmlContent = renderLatexBlocks(htmlContent);
        preview.innerHTML = `<div class="preview-content">${htmlContent}</div>`;
    }
    
    // Update cursor indicator after rendering
    updateCursorIndicator();
}

// Function to get current line number in textarea
function getCurrentLineNumber() {
    const text = markdownInput.value;
    const cursorPos = markdownInput.selectionStart;
    const textBeforeCursor = text.substring(0, cursorPos);
    const lineNumber = textBeforeCursor.split('\n').length;
    return lineNumber;
}

// Function to map line number to rendered element
function updateCursorIndicator() {
    const previewContent = document.querySelector('.preview-content');
    if (!previewContent) return;
    
    // Remove previous indicator
    const previousIndicator = previewContent.querySelector('.cursor-indicator');
    if (previousIndicator) {
        previousIndicator.classList.remove('cursor-indicator');
    }
    
    // Get markdown text and current line
    const text = markdownInput.value;
    if (!text.trim()) return;
    
    const currentLine = getCurrentLineNumber();
    const lines = text.split('\n');
    
    // Find which block the cursor is in by counting non-empty line groups
    let lineCount = 0;
    let blockIndex = 0;
    let inBlock = false;
    
    for (let i = 0; i < lines.length && i < currentLine; i++) {
        const line = lines[i].trim();
        
        if (line.length > 0) {
            if (!inBlock) {
                blockIndex++;
                inBlock = true;
            }
        } else {
            inBlock = false;
        }
    }
    
    // Get all block-level elements in preview (including LaTeX blocks)
    const blockElements = previewContent.querySelectorAll('h1, h2, h3, h4, h5, h6, p, ul, ol, blockquote, pre, table, hr, .latex-block');
    
    if (blockElements.length > 0 && blockIndex > 0) {
        const targetIndex = Math.min(blockIndex - 1, blockElements.length - 1);
        const targetElement = blockElements[targetIndex];
        
        if (targetElement) {
            targetElement.classList.add('cursor-indicator');
            
            // Scroll the page to show the indicator, vertically centered
            // Calculate position to center the element, accounting for fixed editor at bottom
            const elementRect = targetElement.getBoundingClientRect();
            const editorHeight = editorPane.offsetHeight + resizeHandle.offsetHeight;
            const availableHeight = window.innerHeight - editorHeight;
            const elementTop = elementRect.top + window.scrollY;
            const elementHeight = elementRect.height;
            
            // Center the element in the available viewport space
            const scrollTarget = elementTop - (availableHeight / 2) + (elementHeight / 2);
            
            window.scrollTo({
                top: scrollTarget,
                behavior: 'smooth'
            });
        }
    }
}

// Listen for input events
markdownInput.addEventListener('input', updatePreview);

// Listen for cursor position changes
markdownInput.addEventListener('click', updateCursorIndicator);
markdownInput.addEventListener('keyup', updateCursorIndicator);
markdownInput.addEventListener('selectionchange', updateCursorIndicator);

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
        resizeHandle.style.bottom = newHeight + 'px';
        document.body.style.paddingBottom = (newHeight + 8) + 'px';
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
