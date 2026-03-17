import { useState } from 'react';

function TodoItem({ task, onToggle, onDelete, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.text);

    // функция сохрнения. Вызывает onEdit (функцию родителя), передают ID и новый текст, затем выключают режим редактирования
    const handleSave = () => {
        if (editText.trim()) {
            onEdit(task.id, editText);
            setIsEditing(false);
        }
    };

    // по кнопке enter тоже сохраняем и выключаем режим редактирования
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSave();
        }
    };

    if (isEditing) {
        return (
            <li 
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px',
                    borderBottom: '1px solid #eee'
                }}>
                <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onBlur={handleSave}
                    onKeyDown={handleKeyDown}
                    autoFocus
                    style={{ flex: 1, padding: '4px' }}
                />
            </li>
        );
    }

    return (
        <li
            onDoubleClick={() => setIsEditing(true)}
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '8px',
                borderBottom: '1px solid #eee',
                cursor: 'pointer'
            }}>

            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id)}
            />

            <span 
                style={{
                    flex: 1,
                    textDecoration: task.completed ? 'line-through' : 'none',
                    opacity: task.completed ? 0.6 : 1
                }}>
                {task.text}
            </span>

            <button
                onClick={(e) => {
                    e.stopPropagation(); // Чтобы не срабатывал двойной клик
                    onDelete(task.id);
                }}
                style={{
                    background: '#ff4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '4px 8px',
                    cursor: 'pointer'
                }}>
                Удалить
            </button>
        </li>
    );
}

export default TodoItem;