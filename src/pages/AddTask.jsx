import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';

const AddTask = () => {
  const [title, setTitle] = useState('');
  const { addTask } = useContext(TaskContext);
  const navigate = useNavigate(); // Hook para redirecionar de página

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert('Digite um título para a tarefa!');
    
    addTask(title);
    navigate('/'); // Redireciona para a Home
  };

  return (
    <div style={styles.container}>
      <h2>Nova Tarefa</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input 
          type="text" 
          placeholder="O que você precisa fazer?" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <div style={styles.buttonGroup}>
          <Link to="/" style={styles.cancelLink}>Cancelar</Link>
          <button type="submit" style={styles.saveButton}>Salvar</button>
        </div>
      </form>
    </div>
  );
};

const styles = {
  container: { padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '500px', margin: '0 auto' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { padding: '10px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc' },
  buttonGroup: { display: 'flex', gap: '10px', justifyContent: 'flex-end' },
  cancelLink: { padding: '10px 15px', color: '#555', textDecoration: 'none', alignSelf: 'center' },
  saveButton: { backgroundColor: '#007bff', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }
};

export default AddTask;