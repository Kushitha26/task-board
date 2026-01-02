# 📋 Kanban Task Board

A simple Kanban-style task board built with React for managing tasks across three stages: To Do, In Progress, and Done.

## 🚀 Live Demo

**[View Live Demo](https://your-vercel-link.vercel.app)**

## ✨ Features

- ✅ User Authentication (Sign Up / Login / Logout)
- ✅ Create tasks with title, description, assignee, and due date
- ✅ Three columns: To Do, In Progress, Done
- ✅ Drag and drop tasks between columns
- ✅ Task count per column
- ✅ User assignment functionality
- ✅ Due date tracking
- ✅ Data persistence using localStorage
- ✅ Clean and responsive UI

## 🛠️ Tech Stack

- **Frontend:** React.js
- **Styling:** Inline CSS
- **Storage:** localStorage (browser-based)
- **Build Tool:** Vite
- **Deployment:** Vercel

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. Clone the repository
```bash
git clone https://github.com/YOUR-USERNAME/task-board.git
cd task-board
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 🎮 How to Use

1. **Sign Up/Login:** Create an account or login with existing credentials
2. **Create Tasks:** Fill in the task form with title, description, assignee, and due date
3. **Drag & Drop:** Move tasks between columns by dragging them
4. **Track Progress:** Monitor task counts in each column
5. **Logout:** Click logout when done

## 📸 Screenshots

### Login Screen
![Login Screen](screenshots/login.png)

### Task Board
![Task Board](screenshots/board.png)

*(Add screenshots if you have time)*

## 🚀 Deployment

This project is deployed on Vercel. To deploy your own version:
```bash
npm install -g vercel
vercel --prod
```

## 📝 Project Structure
```
task-board/
├── src/
│   ├── App.jsx          # Main application component
│   └── main.jsx         # Entry point
├── public/
├── index.html
├── package.json
└── README.md
```

## 🔮 Future Enhancements

- [ ] Firebase/Supabase integration for multi-user support
- [ ] Task editing and deletion
- [ ] Task filtering and search
- [ ] Task categories/tags
- [ ] Email notifications
- [ ] Dark mode
- [ ] Mobile app version

## 👨‍💻 Author

**Your Name**
- GitHub: [@YOUR-USERNAME](https://github.com/YOUR-USERNAME)
- Email: your.email@example.com

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built as part of Technical Assessment
- React documentation
- Vite build tool

---

**Note:** This project uses localStorage for data persistence. For production use with multiple users, consider integrating a backend database like Firebase or Supabase.
```

**Replace:**
- `YOUR-USERNAME` with your actual GitHub username
- `your-vercel-link.vercel.app` with your actual Vercel link
- `Your Name` and email with your info

---

### 2. **.gitignore** (Should already exist)

Make sure you have a `.gitignore` file with this content:
```
# Dependencies
node_modules

# Build output
dist
build

# Environment variables
.env
.env.local

# Editor directories
.vscode
.idea

# OS files
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*

# Vercel
.vercel