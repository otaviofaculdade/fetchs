import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Função assíncrona para adicionar o usuário
  const addUser = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      setMessage('Por favor, preencha todos os campos');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email
        })
      });

      if (!response.ok) {
        throw new Error("Erro ao adicionar usuário");
      }

      const data = await response.json();
      console.log("Usuário adicionado:", data);
      setMessage('Usuário adicionado com sucesso!');
      setName('');
      setEmail('');

    } catch (error) {
      console.error("Erro:", error);
      setMessage('Erro ao adicionar usuário. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h2>Adicionar Novo Usuário</h2>
      <form onSubmit={addUser}>
        <input
          type="text"
          placeholder="Nome completo"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={loading}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Enviando...' : 'Adicionar Usuário'}
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
