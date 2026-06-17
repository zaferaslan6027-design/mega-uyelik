# My Tasks - To-Do List Application

📝 A modern, feature-rich to-do list application with local storage functionality.

## ✨ Features

### Core Functionality
- ✅ **Add Tasks** - Create new tasks with a simple input
- ✅ **Complete Tasks** - Mark tasks as complete with one click
- ✅ **Edit Tasks** - Update task titles inline
- ✅ **Delete Tasks** - Remove individual or completed tasks
- ✅ **Local Storage** - All data saved locally in your browser

### Advanced Features
- 📊 **Task Statistics** - Real-time stats (Total, Active, Completed, High Priority)
- 🎯 **Priority Levels** - Set task priority (High, Medium, Low)
- 📂 **Categories** - Organize tasks by category (Work, Personal, Shopping, Health, Finance)
- 🔍 **Search & Filter** - Find tasks quickly
- 🌙 **Dark Mode** - Switch between light and dark themes
- 📅 **Completion Rate** - Track your productivity
- ⏰ **Timestamps** - See when tasks were created and completed

## 🚀 Getting Started

### Installation

```bash
# Navigate to the todo-app directory
cd todo-app

# Install dependencies
npm install

# Start the application
npm start
```

The app will open in your browser at `http://localhost:3000`

## 💻 How to Use

### Adding a Task
1. Type your task in the input field
2. Click "Add" or press Enter
3. (Optional) Click the ⚙️ button for advanced options (priority, category)

### Managing Tasks
- **Complete**: Click the circle icon next to the task
- **Edit**: Click the pencil icon
- **Delete**: Click the trash icon
- **Expand**: Click the chevron to see task details

### Filtering & Searching
- Use the **search box** to find tasks by title
- Use **filter buttons** to show All, Active, or Completed tasks
- View **statistics** at the top of the page

### Theme
- Click the **sun/moon icon** in the header to toggle dark mode
- Your theme preference is saved automatically

## 📦 Data Storage

All your tasks are stored in **Local Storage** - a browser feature that saves data locally:
- ✅ No server required
- ✅ Data persists after closing the browser
- ✅ Completely private - data never leaves your computer
- ✅ Works offline

### What Gets Saved
- Task titles and descriptions
- Completion status
- Priority levels
- Categories
- Due dates
- Timestamps
- Theme preference

### Local Storage Size
- Each browser typically allows 5-10MB of local storage
- Our app uses minimal space (usually < 1MB)

## 🎨 Customization

### Colors
Edit `src/styles/index.css` to change the color scheme:
```css
:root {
  --primary: #667eea;
  --success: #48bb78;
  --danger: #f56565;
  /* ...more colors */
}
```

### Categories
Modify the categories in `src/components/TodoInput.js`

## 🔧 Technologies Used

- **React 18** - UI framework
- **Local Storage API** - Data persistence
- **CSS3** - Modern styling with variables
- **React Icons** - Beautiful icons
- **Poppins Font** - Modern typography

## 📱 Responsive Design

- ✅ Mobile-friendly
- ✅ Tablet optimized
- ✅ Desktop experience
- ✅ Touch-friendly buttons

## 🐛 Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## 💡 Tips

1. **Keyboard Shortcuts**
   - Press Enter to add a task
   - Type to search

2. **Organization**
   - Use categories to organize tasks
   - Set priorities for important tasks
   - Use due dates for time-sensitive tasks

3. **Productivity**
   - Check your completion rate
   - Focus on high-priority tasks
   - Clear completed tasks regularly

## 🚀 Performance

- Fast app startup
- Smooth animations
- Instant local storage operations
- No network latency

## 📄 License

MIT License - Feel free to use this project for personal or commercial use.

## 👨‍💻 Developer

Created by Zafer Aslan

---

**My Tasks** - Stay organized and productive! 🎯
