import { useState } from 'react';
import Button from './components/Button';
import Task from './components/Task';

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
    <div className="flex min-h-screen bg-gradient-to-br from-slate-100 to-blue-200 font-sans">
      {/* Seção das Tarefas - Lado Esquerdo */}
      <div className="flex-1 p-8 bg-white/10 backdrop-blur-sm">
        <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center relative">
          Minhas Tarefas
          <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full"></div>
        </h2>
        
        <div className="max-h-[calc(100vh-120px)] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-indigo-400 scrollbar-track-gray-200">
          {tasks.length === 0 ? (
            <div className="text-center text-gray-600 italic mt-16 text-lg">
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
      <div className="flex-1 p-8 bg-white/95 backdrop-blur-sm shadow-2xl">
        <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center relative">
          Nova Tarefa
          <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full"></div>
        </h2>
        
        <form className="flex flex-col gap-6 max-w-md mx-auto" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-gray-800 text-sm" htmlFor="title">
              Título da Tarefa
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="px-4 py-3 border-2 border-gray-200 rounded-lg text-base transition-all duration-200 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              placeholder="Ex: Estudar React..."
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-semibold text-gray-800 text-sm" htmlFor="description">
              Descrição
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="px-4 py-3 border-2 border-gray-200 rounded-lg text-base transition-all duration-200 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 min-h-[120px] resize-y font-sans"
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
