import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';

const Home = () => {
  const { tasks, removeTask, toggleTaskStatus } = useContext(TaskContext);

  return (
    <div style={styles.container}>
      <h2>Minha Lista de Tarefas</h2>
      <Link to="/add-task" style={styles.buttonLink}>➕ Adicionar Nova Tarefa</Link>

      {tasks.length === 0 ? (
        <p style={{ marginTop: '20px' }}>Nenhuma tarefa cadastrada. Comece adicionando uma!</p>
      ) : (
        <ul style={styles.list}>
          {tasks.map(task => (
            <li key={task.id} style={styles.listItem}>
              <span 
                onClick={() => toggleTaskStatus(task.id)}
                style={{ 
                  ...styles.taskText, 
                  textDecoration: task.completed ? 'line-through' : 'none',
                  color: task.completed ? '#888' : '#000'
                }}
              >
                {task.title}
              </span>
              <button onClick={() => removeTask(task.id)} style={styles.deleteButton}>
                Excluir
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const styles = {
  container: { padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '500px', margin: '0 auto' },
  buttonLink: { display: 'inline-block', backgroundColor: '#28a745', color: 'white', padding: '10px 15px', textDecoration: 'none', borderRadius: '5px', marginBottom: '20px' },
  list: { listStyle: 'none', padding: 0 },
  listItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderBottom: '1px solid #ddd' },
  taskText: { cursor: 'pointer', flexGrow: 1 },
  deleteButton: { backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }
};

export default Home;