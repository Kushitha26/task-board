import React, { useState, useEffect } from 'react';

const KanbanBoard = () => {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignee: '',
    dueDate: ''
  });
  
  const [draggedTask, setDraggedTask] = useState(null);
  
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedTasks = localStorage.getItem('tasks');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedTasks) setTasks(JSON.parse(savedTasks));
  }, []);
  
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }, [tasks]);
  
  const handleAuth = () => {
    if (!email || !password) {
      alert('Please fill all fields');
      return;
    }
    
    const userData = { email, id: Date.now() };
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setEmail('');
    setPassword('');
  };
  
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };
  
  const handleCreateTask = () => {
    if (!newTask.title) {
      alert('Task title is required');
      return;
    }
    
    const task = {
      id: Date.now(),
      ...newTask,
      status: 'todo',
      createdBy: user.email
    };
    
    setTasks([...tasks, task]);
    setNewTask({ title: '', description: '', assignee: '', dueDate: '' });
  };
  
  const handleDragStart = (task) => {
    setDraggedTask(task);
  };
  
  const handleDragOver = (e) => {
    e.preventDefault();
  };
  
  const handleDrop = (status) => {
    if (draggedTask) {
      setTasks(tasks.map(task => 
        task.id === draggedTask.id ? { ...task, status } : task
      ));
      setDraggedTask(null);
    }
  };
  
  const todoTasks = tasks.filter(t => t.status === 'todo');
  const inProgressTasks = tasks.filter(t => t.status === 'inprogress');
  const doneTasks = tasks.filter(t => t.status === 'done');
  
  if (!user) {
    return (
      <div style={styles.container}>
        <div style={styles.authCard}>
          <h1 style={styles.title}>📋 Task Board</h1>
          <h2 style={styles.subtitle}>{isSignup ? 'Sign Up' : 'Login'}</h2>
          
          <div style={styles.form}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAuth()}
              style={styles.input}
            />
            <button onClick={handleAuth} style={styles.button}>
              {isSignup ? 'Sign Up' : 'Login'}
            </button>
          </div>
          
          <p style={styles.toggleText}>
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <span 
              style={styles.link} 
              onClick={() => setIsSignup(!isSignup)}
            >
              {isSignup ? 'Login' : 'Sign Up'}
            </span>
          </p>
        </div>
      </div>
    );
  }
  
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.boardTitle}>📋 Kanban Board</h1>
        <div style={styles.userInfo}>
          <span style={styles.userEmail}>{user.email}</span>
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </div>
      </div>
      
      <div style={styles.taskForm}>
        <h3 style={styles.formTitle}>Create New Task</h3>
        <div style={styles.formRow}>
          <input
            type="text"
            placeholder="Task title *"
            value={newTask.title}
            onChange={(e) => setNewTask({...newTask, title: e.target.value})}
            style={styles.formInput}
          />
          <input
            type="text"
            placeholder="Description"
            value={newTask.description}
            onChange={(e) => setNewTask({...newTask, description: e.target.value})}
            style={styles.formInput}
          />
          <input
            type="text"
            placeholder="Assign to"
            value={newTask.assignee}
            onChange={(e) => setNewTask({...newTask, assignee: e.target.value})}
            style={styles.formInput}
          />
          <input
            type="date"
            value={newTask.dueDate}
            onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
            style={styles.formInput}
          />
          <button onClick={handleCreateTask} style={styles.createBtn}>+ Add Task</button>
        </div>
      </div>
      
      <div style={styles.board}>
        <div 
          style={styles.column}
          onDragOver={handleDragOver}
          onDrop={() => handleDrop('todo')}
        >
          <div style={styles.columnHeader}>
            <h3 style={styles.columnTitle}>📝 To Do</h3>
            <span style={styles.count}>{todoTasks.length}</span>
          </div>
          <div style={styles.taskList}>
            {todoTasks.map(task => (
              <div
                key={task.id}
                draggable
                onDragStart={() => handleDragStart(task)}
                style={styles.taskCard}
              >
                <h4 style={styles.taskTitle}>{task.title}</h4>
                {task.description && <p style={styles.taskDesc}>{task.description}</p>}
                {task.assignee && <p style={styles.taskMeta}>👤 {task.assignee}</p>}
                {task.dueDate && <p style={styles.taskMeta}>📅 {task.dueDate}</p>}
              </div>
            ))}
          </div>
        </div>
        
        <div 
          style={styles.column}
          onDragOver={handleDragOver}
          onDrop={() => handleDrop('inprogress')}
        >
          <div style={styles.columnHeader}>
            <h3 style={styles.columnTitle}>⚙️ In Progress</h3>
            <span style={styles.count}>{inProgressTasks.length}</span>
          </div>
          <div style={styles.taskList}>
            {inProgressTasks.map(task => (
              <div
                key={task.id}
                draggable
                onDragStart={() => handleDragStart(task)}
                style={styles.taskCard}
              >
                <h4 style={styles.taskTitle}>{task.title}</h4>
                {task.description && <p style={styles.taskDesc}>{task.description}</p>}
                {task.assignee && <p style={styles.taskMeta}>👤 {task.assignee}</p>}
                {task.dueDate && <p style={styles.taskMeta}>📅 {task.dueDate}</p>}
              </div>
            ))}
          </div>
        </div>
        
        <div 
          style={styles.column}
          onDragOver={handleDragOver}
          onDrop={() => handleDrop('done')}
        >
          <div style={styles.columnHeader}>
            <h3 style={styles.columnTitle}>✅ Done</h3>
            <span style={styles.count}>{doneTasks.length}</span>
          </div>
          <div style={styles.taskList}>
            {doneTasks.map(task => (
              <div
                key={task.id}
                draggable
                onDragStart={() => handleDragStart(task)}
                style={styles.taskCard}
              >
                <h4 style={styles.taskTitle}>{task.title}</h4>
                {task.description && <p style={styles.taskDesc}>{task.description}</p>}
                {task.assignee && <p style={styles.taskMeta}>👤 {task.assignee}</p>}
                {task.dueDate && <p style={styles.taskMeta}>📅 {task.dueDate}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  authCard: {
    maxWidth: '400px',
    margin: '100px auto',
    background: 'white',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
  },
  title: {
    textAlign: 'center',
    fontSize: '2.5em',
    margin: '0 0 10px 0',
    color: '#333'
  },
  subtitle: {
    textAlign: 'center',
    color: '#666',
    marginBottom: '30px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  input: {
    padding: '12px',
    fontSize: '16px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    outline: 'none',
    transition: 'border 0.3s'
  },
  button: {
    padding: '12px',
    fontSize: '16px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background 0.3s'
  },
  toggleText: {
    textAlign: 'center',
    marginTop: '20px',
    color: '#666'
  },
  link: {
    color: '#667eea',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'white',
    padding: '20px 30px',
    borderRadius: '12px',
    marginBottom: '20px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  boardTitle: {
    margin: 0,
    color: '#333',
    fontSize: '1.8em'
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  },
  userEmail: {
    color: '#666',
    fontWeight: '500'
  },
  logoutBtn: {
    padding: '8px 16px',
    background: '#ff4757',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  taskForm: {
    background: 'white',
    padding: '20px 30px',
    borderRadius: '12px',
    marginBottom: '20px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  formTitle: {
    margin: '0 0 15px 0',
    color: '#333'
  },
  formRow: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap'
  },
  formInput: {
    flex: '1',
    minWidth: '150px',
    padding: '10px',
    border: '2px solid #e0e0e0',
    borderRadius: '6px',
    fontSize: '14px'
  },
  createBtn: {
    padding: '10px 20px',
    background: '#2ecc71',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px'
  },
  board: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px'
  },
  column: {
    background: '#f8f9fa',
    borderRadius: '12px',
    padding: '20px',
    minHeight: '500px'
  },
  columnHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
    paddingBottom: '10px',
    borderBottom: '2px solid #e0e0e0'
  },
  columnTitle: {
    margin: 0,
    color: '#333',
    fontSize: '1.2em'
  },
  count: {
    background: '#667eea',
    color: 'white',
    padding: '4px 10px',
    borderRadius: '12px',
    fontSize: '0.9em',
    fontWeight: 'bold'
  },
  taskList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  taskCard: {
    background: 'white',
    padding: '15px',
    borderRadius: '8px',
    cursor: 'grab',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s'
  },
  taskTitle: {
    margin: '0 0 8px 0',
    color: '#333',
    fontSize: '1em'
  },
  taskDesc: {
    margin: '0 0 8px 0',
    color: '#666',
    fontSize: '0.9em'
  },
  taskMeta: {
    margin: '4px 0',
    color: '#888',
    fontSize: '0.85em'
  }
};

export default KanbanBoard;