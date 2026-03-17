import { useState, useEffect } from 'react';
import AddTodoForm from './components/AddTodoForm';
import TodoFilters from './components/TodoFilters';
import TodoItem from './components/TodoItem';

function App() {
    // Состояние для списка задач
    const [todos, setTodos] = useState(() => {
        // Загружаем сохраненные задачи из localStorage
        const saved = localStorage.getItem('todos');
        return saved ? JSON.parse(saved) : [];
    });

    // Состояние для текущего фильтра
    const [filter, setFilter] = useState('all');

    // Состояние для темы (доп. задание)
    const [isDark, setIsDark] = useState(false);

    // Сохраняем задачи в localStorage при каждом изменении
    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    // Добавление новой задачи
    const addTodo = (text) => {
        const newTodo = {
            id: Date.now(),
            text: text,
            completed: false
        };
        setTodos([...todos, newTodo]);
    };

    // Переключение статуса задачи
    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    // Удаление задачи
    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    // Редактирование задачи (доп. задание)
    const editTodo = (id, newText) => {
        setTodos(todos.map(todo =>
        todo.id === id ? { ...todo, text: newText } : todo
        ));
    };

    // Переключение темы (доп. задание)
    const toggleTheme = () => {
        setIsDark(!isDark);
    };

    // Фильтрация задач
    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true; // 'all'
    });

    // Подсчет активных задач
    const activeCount = todos.filter(todo => !todo.completed).length;

    // === СТИЛИ ДЛЯ ТЕМЫ НА ВСЮ СТРАНИЦУ ===
    const appStyles = {
        minHeight: '100vh',       // Высота на весь экран
        width: '100%',            // Ширина на весь экран
        backgroundColor: isDark ? '#222' : '#f5f5f5', // Цвет фона всей страницы
        color: isDark ? '#fff' : '#333',              // Цвет текста
        transition: 'all 0.3s',   // Плавное переключение
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
        boxSizing: 'border-box'
    };

    const containerStyles = {
        maxWidth: '600px',
        margin: '0 auto',         // Центрирование контейнера
        backgroundColor: isDark ? '#333' : '#fff', // Фон контейнера чуть отличается
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    };

    const buttonThemeStyle = {
        marginTop: '20px',
        padding: '8px 16px',
        background: isDark ? '#fff' : '#333',
        color: isDark ? '#333' : '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        width: '100%'
    };

    return (
        // ВНЕШНИЙ КОНТЕЙНЕР - на всю страницу
        <div style={appStyles}>
            {/* ВНУТРЕННИЙ КОНТЕЙНЕР - центральная карточка */}
            <div style={containerStyles}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h1 style={{ margin: 0, fontSize: '24px' }}>Менеджер задач</h1>
                    <button 
                        onClick={toggleTheme} 
                        style={{ 
                            padding: '8px 16px', 
                            cursor: 'pointer',
                            background: isDark ? '#ffd700' : '#333',
                            color: isDark ? '#333' : '#fff',
                            border: 'none',
                            borderRadius: '4px'
                        }}>
                        {isDark ? '☀️ Светлая' : '🌙 Темная'}
                    </button>
                </div>

                <AddTodoForm onAdd={addTodo} />

                <TodoFilters
                    filter={filter}
                    onFilterChange={setFilter}
                    activeCount={activeCount}
                />

                {filteredTodos.length === 0 ? (
                    <p style={{ textAlign: 'center', opacity: 0.6 }}>
                        {filter === 'all' ? 'Задач пока нет' :
                        filter === 'active' ? 'Нет активных задач' : 'Нет выполненных задач'}
                    </p>
                ) : (
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {filteredTodos.map(todo => (
                            <TodoItem
                                key={todo.id}
                                task={todo}
                                onToggle={toggleTodo}
                                onDelete={deleteTodo}
                                onEdit={editTodo}
                            />
                        ))}
                    </ul>
                )}

                {todos.length > 0 && (
                    <button
                        onClick={() => setTodos([])}
                        style={{
                            ...buttonThemeStyle,
                            background: '#dc3545',
                            color: 'white'
                        }}>
                        Очистить всё
                    </button>
                )}
            </div>
        </div>
    );
}

export default App;