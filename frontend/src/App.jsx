import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:8080/api/providers';

function App() {
  const [providers, setProviders] = useState([]);
  const [name, setName] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState('Active');
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  const fetchProviders = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Request failed');
      const data = await response.json();
      setProviders(data);
    } catch (error) {
      setMessage('Unable to connect to the backend.');
    }
  };

  useEffect(() => {
    fetchProviders();
  }, []);

  const resetForm = () => {
    setName('');
    setSpecialization('');
    setEmail('');
    setPhone('');
    setStatus('Active');
    setEditingId(null);
  };

  const saveProvider = async (e) => {
    e.preventDefault();

    const provider = {
      name,
      specialization,
      email,
      phone,
      status
    };

    try {
      const response = await fetch(
        editingId === null
          ? API_URL
          : `${API_URL}/${editingId}`,
        {
          method: editingId === null ? 'POST' : 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(provider)
        }
      );

      if (!response.ok) {
        throw new Error('Failed to save provider');
      }

      setMessage(
        editingId === null
          ? 'Provider added successfully.'
          : 'Provider updated successfully.'
      );

      resetForm();
      await fetchProviders();

    } catch (error) {
      setMessage('Error saving provider.');
    }
  };

  const editProvider = (provider) => {
    setEditingId(provider.id);
    setName(provider.name || '');
    setSpecialization(provider.specialization || '');
    setEmail(provider.email || '');
    setPhone(provider.phone || '');
    setStatus(provider.status || 'Active');
  };

  const deleteProvider = async (id) => {
    if (!window.confirm('Delete this provider?')) return;

    try {
      const response = await fetch(
        `${API_URL}/${id}`,
        { method: 'DELETE' }
      );

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      if (editingId === id) resetForm();

      setMessage('Provider deleted successfully.');
      await fetchProviders();

    } catch (error) {
      setMessage('Error deleting provider.');
    }
  };

  return (
    <div style={{ padding: '25px', fontFamily: 'Arial' }}>

      <h1>Healthcare Provider Management System</h1>

      <p>{message}</p>

      <h2>
        {editingId === null ? 'Add Provider' : 'Update Provider'}
      </h2>

      <form onSubmit={saveProvider}>

        <input
          type="text"
          placeholder="Provider Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Specialization"
          value={specialization}
          onChange={e => setSpecialization(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          required
        />

        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button type="submit">
          {editingId === null ? 'Add Provider' : 'Update Provider'}
        </button>

        {editingId !== null && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}

      </form>

      <h2>Registered Providers</h2>

      <table border="1" cellPadding="10"
        style={{ borderCollapse: 'collapse', width: '100%' }}>

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Specialization</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {providers.map(provider => (
            <tr key={provider.id}>
              <td>{provider.id}</td>
              <td>{provider.name}</td>
              <td>{provider.specialization}</td>
              <td>{provider.email}</td>
              <td>{provider.phone}</td>
              <td>{provider.status}</td>
              <td>
                <button onClick={() => editProvider(provider)}>
                  Edit
                </button>

                <button onClick={() => deleteProvider(provider.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default App;