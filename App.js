import React, { useState, useEffect } from "react";
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingUser, setEditingUser] = useState(null);

  const [weatherData, setWeatherData] = useState([]);
  const [cities, setCities] = useState("London,Tokyo");

  // Fetch users
  const fetchUsers = () => {
    fetch("http://127.0.0.1:5000/users")
      .then(res => res.json())
      .then(setUsers);
  };

  // Add user
  const addUser = () => {
    if (!name || !email) return;
    fetch("http://127.0.0.1:5000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    }).then(() => {
      setName("");
      setEmail("");
      fetchUsers();
    });
  };

  // Edit user
  const saveEditUser = () => {
    fetch(`http://127.0.0.1:5000/users/${editingUser.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: editingUser.name, email: editingUser.email }),
    }).then(() => {
      setEditingUser(null);
      fetchUsers();
    });
  };

  // Delete user
  const deleteUser = (id) => {
    fetch(`http://127.0.0.1:5000/users/${id}`, { method: "DELETE" }).then(fetchUsers);
  };

  // Fetch weather
  const fetchWeather = () => {
    fetch(`http://127.0.0.1:5000/weather?cities=${cities}`)
      .then(res => res.json())
      .then(setWeatherData);
  };

  useEffect(() => {
    fetchUsers();
    fetchWeather();
  }, []);

  return (
    <div className="container">
      <div className="user-section">
        <h1>User Management</h1>
        <div>
          {editingUser ? (
            <>
              <input
                value={editingUser.name}
                onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
              />
              <input
                value={editingUser.email}
                onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
              />
              <button className="add-btn" onClick={saveEditUser}>Save</button>
              <button className="delete-btn" onClick={() => setEditingUser(null)}>Cancel</button>
            </>
          ) : (
            <>
              <input
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="add-btn" onClick={addUser}>Add User</button>
            </>
          )}
        </div>
        <ul className="user-list">
          {users.map((u) => (
            <li key={u.id}>
              <span>{u.name} ({u.email})</span>
              <div>
                <button className="add-btn" onClick={() => setEditingUser(u)}>Edit</button>
                <button className="delete-btn" onClick={() => deleteUser(u.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="weather-section">
        <h1>Weather Data</h1>
        <div>
          <input
            placeholder="Enter cities (comma separated)"
            value={cities}
            onChange={(e) => setCities(e.target.value)}
          />
          <button className="fetch-btn" onClick={fetchWeather}>Get Weather</button>
        </div>
        <ul className="weather-list">
          {weatherData.map((w, i) => (
            <li key={i}>
              {w.city}: {w.temperature ? `${w.temperature}°C, ${w.weather}` : w.weather}
            </li>
          ))}
        </ul>
        <button
          className="csv-button"
          onClick={() => {
            window.open(`http://127.0.0.1:5000/weather/csv?cities=${cities}`, "_blank");
          }}
        >
          Download Weather CSV
        </button>
      </div>
    </div>
  );
}

export default App;
