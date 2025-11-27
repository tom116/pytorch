/**
 * PyTorch AI Sidebar Integration
 * 
 * This script replaces the default RunLLM modal behavior with a sidebar
 * that allows users to keep reading documentation while chatting with AI.
 */

document.addEventListener("DOMContentLoaded", function () {
  // Create the sidebar HTML structure
  createAISidebar();
  
  // Initialize the RunLLM widget with custom configuration
  initRunLLMWidget();
  
  // Set up event listeners
  setupEventListeners();
});

/**
 * Create the AI Sidebar DOM structure
 */
function createAISidebar() {
  // Create overlay
  const overlay = document.createElement('div');
  overlay.id = 'ai-sidebar-overlay';
  document.body.appendChild(overlay);
  
  // Create sidebar
  const sidebar = document.createElement('aside');
  sidebar.id = 'ai-sidebar';
  sidebar.innerHTML = `
    <div class="ai-sidebar-header">
      <h3>
        <svg class="ai-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        PyTorch AI Assistant
      </h3>
      <button class="ai-sidebar-close" id="ai-sidebar-close" aria-label="Close sidebar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
    <div class="ai-sidebar-content" id="ai-sidebar-content">
      <!-- RunLLM widget will be embedded here -->
      <div id="runllm-container"></div>
    </div>
  `;
  document.body.appendChild(sidebar);
  
  // Create the "Ask AI" floating button
  const askAiBtn = document.createElement('button');
  askAiBtn.id = 'ask-ai-btn';
  askAiBtn.className = 'ask-ai-btn';
  askAiBtn.innerHTML = `
    <svg class="ai-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13 17L18 12L13 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M6 17L11 12L6 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    Ask AI
  `;
  document.body.appendChild(askAiBtn);
}

/**
 * Initialize the RunLLM widget
 */
function initRunLLMWidget() {
  var script = document.createElement("script");
  script.type = "module";
  script.id = "runllm-widget-script";
  script.src = "https://widget.runllm.com";
  
  script.setAttribute("version", "stable");
  script.setAttribute("crossorigin", "true");
  script.setAttribute("runllm-keyboard-shortcut", "Mod+j");
  script.setAttribute("runllm-name", "PyTorch");
  script.setAttribute("runllm-position", "BOTTOM_RIGHT");
  script.setAttribute("runllm-assistant-id", "834");
  
  // Configure to embed in our container instead of modal
  script.setAttribute("runllm-preset", "docusaurus");
  script.setAttribute("runllm-slack-community-url", "");
  script.setAttribute("runllm-community-type", "discourse");
  script.setAttribute("runllm-community-url", "https://discuss.pytorch.org/");
  
  script.async = true;
  document.head.appendChild(script);
  
  // Monitor for RunLLM widget creation and intercept its behavior
  observeRunLLMWidget();
}

/**
 * Observe and intercept RunLLM widget behavior
 */
function observeRunLLMWidget() {
  // Watch for the RunLLM button to be added
  const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
      mutation.addedNodes.forEach(function(node) {
        if (node.nodeType === 1) {
          // Check if it's the RunLLM trigger button
          if (node.tagName === 'BUTTON' && 
              (node.className.includes('runllm') || 
               node.id.includes('runllm') ||
               node.getAttribute('data-runllm'))) {
            interceptRunLLMButton(node);
          }
          
          // Check for RunLLM elements inside added nodes
          const runllmElements = node.querySelectorAll ? 
            node.querySelectorAll('[class*="runllm"], [id*="runllm"]') : [];
          runllmElements.forEach(function(el) {
            if (el.tagName === 'BUTTON') {
              interceptRunLLMButton(el);
            }
          });
          
          // Hide any modal/overlay elements from RunLLM
          if (node.className && typeof node.className === 'string') {
            if (node.className.includes('modal') || 
                node.className.includes('overlay') ||
                node.className.includes('backdrop')) {
              if (node.id !== 'ai-sidebar' && 
                  node.id !== 'ai-sidebar-overlay') {
                node.style.display = 'none';
              }
            }
          }
        }
      });
    });
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

/**
 * Intercept RunLLM button clicks to open sidebar instead
 */
function interceptRunLLMButton(button) {
  // Store original click handler
  const originalOnClick = button.onclick;
  
  // Override click behavior
  button.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    openAISidebar();
  }, true);
  
  // Hide the original button since we have our own
  button.style.display = 'none';
}

/**
 * Set up event listeners for sidebar interactions
 */
function setupEventListeners() {
  // Ask AI button click
  document.getElementById('ask-ai-btn').addEventListener('click', openAISidebar);
  
  // Close button click
  document.getElementById('ai-sidebar-close').addEventListener('click', closeAISidebar);
  
  // Overlay click to close
  document.getElementById('ai-sidebar-overlay').addEventListener('click', closeAISidebar);
  
  // ESC key to close
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      const sidebar = document.getElementById('ai-sidebar');
      if (sidebar && sidebar.classList.contains('open')) {
        closeAISidebar();
      }
    }
  });
  
  // Keyboard shortcut (Mod+j) to toggle sidebar
  document.addEventListener('keydown', function(e) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'j') {
      e.preventDefault();
      toggleAISidebar();
    }
  });
}

/**
 * Open the AI sidebar
 */
function openAISidebar() {
  const sidebar = document.getElementById('ai-sidebar');
  const overlay = document.getElementById('ai-sidebar-overlay');
  const askAiBtn = document.getElementById('ask-ai-btn');
  
  sidebar.classList.add('open');
  overlay.classList.add('active');
  askAiBtn.classList.add('hidden');
  
  // Focus the input if RunLLM has one
  setTimeout(function() {
    const input = sidebar.querySelector('input, textarea');
    if (input) {
      input.focus();
    }
  }, 300);
}

/**
 * Close the AI sidebar
 */
function closeAISidebar() {
  const sidebar = document.getElementById('ai-sidebar');
  const overlay = document.getElementById('ai-sidebar-overlay');
  const askAiBtn = document.getElementById('ask-ai-btn');
  
  sidebar.classList.remove('open');
  overlay.classList.remove('active');
  askAiBtn.classList.remove('hidden');
}

/**
 * Toggle the AI sidebar
 */
function toggleAISidebar() {
  const sidebar = document.getElementById('ai-sidebar');
  if (sidebar.classList.contains('open')) {
    closeAISidebar();
  } else {
    openAISidebar();
  }
}
