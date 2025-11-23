import React, { useState } from 'react'

const TaskItem = ({ task, onDelete, onToggle, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)

  const handleEdit = () => {
    if (isEditing && editText.trim()) {
      onEdit(task.id, editText.trim())
    }
    setIsEditing(!isEditing)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEdit()
    }
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="task-checkbox"
        />
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={handleKeyPress}
            onBlur={handleEdit}
            className="edit-input"
            autoFocus
          />
        ) : (
          <span className="task-text" onDoubleClick={() => setIsEditing(true)}>
            {task.text}
          </span>
        )}
      </div>
      <div className="task-actions">
        <button
          onClick={handleEdit}
          className="edit-button"
          title="Edit task"
        >
          {isEditing ? '💾' : '✏️'}
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="delete-button"
          title="Delete task"
        >
          🗑️
        </button>
      </div>
    </div>
  )
}

export default TaskItem