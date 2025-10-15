import { useState } from 'react';
import styles from './App.module.css';
import Button from './_components/Button';
import Task from './_components/Task';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (title.trim() && description.trim()) {
      const newTask = {
        id: Date.now(),
        title: title.trim(),
        description: description.trim()
      };
      
      setTasks(prevTasks => [...prevTasks, newTask]);
      setTitle('');
      setDescription('');
    }
  };

  return (
    <div className={styles.container}>
      {/* Seção das Tarefas - Lado Esquerdo */}
      <div className={styles.tasksSection}>
        <h2 className={styles.sectionTitle}>Minhas Tarefas</h2>
        
        <div className={styles.tasksList}>
          {tasks.length === 0 ? (
            <div className={styles.emptyState}>
              Nenhuma tarefa cadastrada ainda.<br />
              Use o formulário ao lado para adicionar!
            </div>
          ) : (
            tasks.map(task => (
              <Task 
                key={task.id}
                title={task.title}
                description={task.description}
              />
            ))
          )}
        </div>
      </div>

      {/* Seção do Formulário - Lado Direito */}
      <div className={styles.formSection}>
        <h2 className={styles.sectionTitle}>Nova Tarefa</h2>
        
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="title">
              Título da Tarefa
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={styles.input}
              placeholder="Ex: Estudar React..."
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="description">
              Descrição
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={`${styles.input} ${styles.textarea}`}
              placeholder="Descreva os detalhes da tarefa..."
              required
            />
          </div>

          <Button type="submit" variant="primary">
            Cadastrar Tarefa
          </Button>
        </form>
      </div>
    </div>
  );
}

export default App;
