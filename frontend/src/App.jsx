import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'; // <-- Imports the CSS we just made

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState(null);

  const getUsers = () => {
    axios.get('http://localhost:5000/users').then(res => setUsers(res.data));
  };

  useEffect(() => { getUsers(); }, []);

  const saveUser = () => {
    if (!name.trim()) return; // Prevents saving empty names
    
    if (editingId) {
      axios.put(`http://localhost:5000/users/${editingId}`, { name })
        .then(() => { setEditingId(null); setName(''); getUsers(); });
    } else {
      axios.post('http://localhost:5000/users', { name })
        .then(() => { setName(''); getUsers(); });
    }
  };

  const deleteUser = (id) => {
    axios.delete(`http://localhost:5000/users/${id}`).then(() => getUsers());
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1>User Manager</h1>
        
        <div className="input-group">
          <input 
            type="text"
            className="modern-input"
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="Enter a name..." 
          />
          <button 
            onClick={saveUser} 
            className={`btn ${editingId ? "btn-update" : "btn-add"}`}
          >
            {editingId ? "Update" : "Add"}
          </button>
        </div>

        <ul className="user-list">
          {users.map(user => (
            <li key={user._id} className="user-item">
              <span className="user-name">{user.name}</span>
              <div className="action-buttons">
                <button 
                  className="btn btn-edit"
                  onClick={() => { setName(user.name); setEditingId(user._id); }}
                >
                  Edit
                </button>
                <button 
                  className="btn btn-delete"
                  onClick={() => deleteUser(user._id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;