# PyTorch Documentation - AI Sidebar Demo

This demo showcases an improved UX for the PyTorch documentation "Ask AI" feature. Instead of using a modal that blocks the entire page, this implementation uses a **sidebar** that allows users to continue reading the documentation while interacting with the AI assistant.

## 🎯 Key Features

### ✨ Sidebar Instead of Modal
- **Non-blocking**: Users can keep the documentation visible while chatting with AI
- **Smooth animations**: Elegant slide-in/out transitions
- **Responsive design**: Adapts to different screen sizes

### 🎨 Beautiful UI
- **Modern design**: Clean, professional interface matching PyTorch branding
- **Dark theme ready**: Consistent with PyTorch's design system
- **Intuitive interactions**: Clear visual feedback for all actions

### 📱 User Experience
- **Multiple entry points**: Header button or floating action button
- **Suggested questions**: Quick-start prompts for common queries
- **Typing indicators**: Visual feedback during AI responses
- **Keyboard shortcuts**: ESC to close, Enter to send messages
- **Auto-scrolling**: Automatic scroll to latest messages

## 🚀 Quick Start

### Method 1: Python HTTP Server (Recommended)

```bash
# Navigate to the docs directory
cd /Users/tom.mulamoottil/tom/pytorch/pytorch/docs

# Run the server
python serve_demo.py

# Or specify a custom port
python serve_demo.py 8080
```

Then open your browser to: **http://localhost:8000/ai-sidebar-demo.html**

### Method 2: Direct File Opening

You can also simply open the `ai-sidebar-demo.html` file directly in your browser:

```bash
open ai-sidebar-demo.html  # macOS
# or
xdg-open ai-sidebar-demo.html  # Linux
# or just drag the file into your browser
```

## 📖 How to Use

1. **Open the demo page** using one of the methods above
2. **Click "Ask AI"** in the navigation bar OR click the floating robot button in the bottom-right
3. **Try the suggested questions** or type your own
4. **Continue reading** the documentation - the sidebar doesn't block your view!
5. **Close the sidebar** by clicking the X button, clicking outside, or pressing ESC

## 🎨 Design Highlights

### Visual Design
- **PyTorch Orange (#EE4C2C)**: Primary brand color for buttons and accents
- **Clean typography**: System fonts for optimal readability
- **Spacious layout**: Comfortable reading experience
- **Smooth transitions**: 300ms cubic-bezier animations

### Layout Structure
```
┌─────────────────────────────────────────┐
│         Navigation Bar                   │
├─────────┬────────────────────┬──────────┤
│  Doc    │   Main Content     │   AI     │
│  Nav    │   Area             │ Sidebar  │
│ (fixed) │   (scrollable)     │ (slide)  │
│         │                    │          │
└─────────┴────────────────────┴──────────┘
```

### Responsive Behavior
- **Desktop (>1024px)**: Full layout with doc navigation sidebar
- **Tablet (768-1024px)**: Hidden doc nav, full-width content
- **Mobile (<768px)**: AI sidebar becomes full-screen overlay

## 🔧 Technical Implementation

### Key Components

1. **Sidebar Structure**
   - Fixed positioning with slide-in animation
   - Flexbox layout for header, content, and footer
   - Overflow handling for long conversations

2. **Chat Interface**
   - Message bubbles with avatars
   - Typing indicator animation
   - Auto-expanding input textarea

3. **State Management**
   - Simple vanilla JavaScript
   - No framework dependencies
   - Efficient DOM manipulation

### Files Structure
```
docs/
├── ai-sidebar-demo.html    # Main demo page (standalone)
├── serve_demo.py           # Python HTTP server
└── AI_SIDEBAR_DEMO.md      # This file
```

## 💡 Advantages Over Modal

| Feature | Modal | Sidebar (This Demo) |
|---------|-------|---------------------|
| View documentation while chatting | ❌ No | ✅ Yes |
| Page remains interactive | ❌ No | ✅ Yes |
| Persistent conversation | ❌ Usually closes | ✅ Stays open |
| Less disruptive | ❌ Blocks view | ✅ Slides in |
| Better for long conversations | ❌ Limited space | ✅ Full height |

## 🎯 Integration with PyTorch Docs

To integrate this into the actual PyTorch documentation:

1. **Add the CSS** to `docs/source/_static/css/custom.css`
2. **Add the JavaScript** to a new file in `docs/source/_static/js/`
3. **Modify the RunLLM widget** configuration to render in the sidebar container
4. **Update the template** to include the sidebar HTML structure

The current implementation in the built docs already has:
- `runllm-sidebar-override.js` - JavaScript to intercept modal behavior
- `custom.css` - Styles for the sidebar (in build/html/_static/css/)

## 📝 Notes

- This is a **standalone demo** that doesn't require building the full PyTorch docs
- The AI responses are **simulated** for demonstration purposes
- In production, this would integrate with the actual RunLLM widget API
- The demo is fully self-contained in a single HTML file for easy sharing

## 🤝 Feedback

Try out the demo and see how the sidebar UX compares to the traditional modal approach. The sidebar allows for a more seamless documentation browsing experience while still providing easy access to AI assistance.

---

**Created**: November 2025  
**Purpose**: UX improvement demonstration for PyTorch documentation

