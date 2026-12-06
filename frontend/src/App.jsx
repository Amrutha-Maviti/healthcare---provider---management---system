import React, { useState } from 'react';

function App() {
  const [providers, setProviders] = useState([]);
  const [name, setName] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [email, setEmail] = useState('');

  const addProvider = (e) => {
    e.preventDefault();

    setProviders([
      ...providers,
      {
        id: Date.now(),
        name,
        specialization,
        email
      }
    ]);

    setName('');
    setSpecialization('');
    setEmail('');
  };

  const deleteProvider = (id) => {
    setProviders(
      providers.filter(provider => provider.id !== id)
    );
  };

  return (
    <div className="container">
      <h1>Healthcare Provider Management System</h1>

      <h2>Register Provider</h2>

      <form onSubmit={addProvider}>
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

        <button type="submit">Add Provider</button>
      </form>

      <h2>Registered Providers</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Specialization</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {providers.map(provider => (
            <tr key={provider.id}>
              <td>{provider.name}</td>
              <td>{provider.specialization}</td>
              <td>{provider.email}</td>
              <td>
                <button
                  onClick={() => deleteProvider(provider.id)}
                >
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