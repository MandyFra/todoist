import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { FiPlus, FiTrash2, FiDownload, FiEdit2, FiX } from 'react-icons/fi';
import './CSVTracker.scss';

export const CSVTracker = () => {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [descriptionValue, setDescriptionValue] = useState('');
  const [priorityValue, setPriorityValue] = useState('Medium');
  const [statusValue, setStatusValue] = useState('To Do');
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({});

  const addTask = () => {
    if (inputValue.trim()) {
      const newTask = {
        id: Date.now(),
        title: inputValue,
        description: descriptionValue,
        priority: priorityValue,
        status: statusValue,
        createdDate: new Date().toLocaleDateString(),
      };
      setTasks([...tasks, newTask]);
      setInputValue('');
      setDescriptionValue('');
      setPriorityValue('Medium');
      setStatusValue('To Do');
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditValues({ ...task });
  };

  const saveEdit = () => {
    setTasks(
      tasks.map((task) => (task.id === editingId ? editValues : task))
    );
    setEditingId(null);
    setEditValues({});
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValues({});
  };

  const exportToCSV = () => {
    if (tasks.length === 0) {
      alert('No tasks to export!');
      return;
    }

    const headers = ['Title', 'Description', 'Priority', 'Status', 'Created Date'];
    const csvContent = [
      headers.join(','),
      ...tasks.map((task) =>
        [
          `"${task.title.replace(/"/g, '""')}"`,
          `"${task.description.replace(/"/g, '""')}"`,
          task.priority,
          task.status,
          task.createdDate,
        ].join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `tasks-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="csv-tracker">
      <div className="csv-tracker__header">
        <h1 className="csv-tracker__title">Task Tracker</h1>
        <p className="csv-tracker__subtitle">
          Build, manage, and export your tasks with ease
        </p>
      </div>

      <div className="csv-tracker__input-section">
        <div className="csv-tracker__input-group">
          <input
            type="text"
            className="csv-tracker__input"
            placeholder="Task title..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <input
            type="text"
            className="csv-tracker__input"
            placeholder="Description (optional)..."
            value={descriptionValue}
            onChange={(e) => setDescriptionValue(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <select
            className="csv-tracker__select"
            value={priorityValue}
            onChange={(e) => setPriorityValue(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <select
            className="csv-tracker__select"
            value={statusValue}
            onChange={(e) => setStatusValue(e.target.value)}
          >
            <option>To Do</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
          <button
            className="csv-tracker__btn csv-tracker__btn--add"
            onClick={addTask}
            type="button"
          >
            <FiPlus /> Add Task
          </button>
        </div>
      </div>

      <div className="csv-tracker__content">
        {tasks.length === 0 ? (
          <div className="csv-tracker__empty">
            <p>No tasks yet. Add one to get started!</p>
          </div>
        ) : (
          <div className="csv-tracker__table-wrapper">
            <table className="csv-tracker__table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id} className="csv-tracker__row">
                    {editingId === task.id ? (
                      <>
                        <td>
                          <input
                            type="text"
                            className="csv-tracker__edit-input"
                            value={editValues.title}
                            onChange={(e) =>
                              setEditValues({
                                ...editValues,
                                title: e.target.value,
                              })
                            }
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="csv-tracker__edit-input"
                            value={editValues.description}
                            onChange={(e) =>
                              setEditValues({
                                ...editValues,
                                description: e.target.value,
                              })
                            }
                          />
                        </td>
                        <td>
                          <select
                            className="csv-tracker__edit-select"
                            value={editValues.priority}
                            onChange={(e) =>
                              setEditValues({
                                ...editValues,
                                priority: e.target.value,
                              })
                            }
                          >
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                          </select>
                        </td>
                        <td>
                          <select
                            className="csv-tracker__edit-select"
                            value={editValues.status}
                            onChange={(e) =>
                              setEditValues({
                                ...editValues,
                                status: e.target.value,
                              })
                            }
                          >
                            <option>To Do</option>
                            <option>In Progress</option>
                            <option>Done</option>
                          </select>
                        </td>
                        <td>{editValues.createdDate}</td>
                        <td>
                          <div className="csv-tracker__actions">
                            <button
                              className="csv-tracker__action-btn csv-tracker__action-btn--save"
                              onClick={saveEdit}
                              type="button"
                              title="Save"
                            >
                              Save
                            </button>
                            <button
                              className="csv-tracker__action-btn csv-tracker__action-btn--cancel"
                              onClick={cancelEdit}
                              type="button"
                              title="Cancel"
                            >
                              <FiX />
                            </button>
                          </div>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="csv-tracker__cell-title">{task.title}</td>
                        <td>{task.description}</td>
                        <td>
                          <span
                            className={`csv-tracker__priority csv-tracker__priority--${task.priority.toLowerCase()}`}
                          >
                            {task.priority}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`csv-tracker__status csv-tracker__status--${task.status
                              .toLowerCase()
                              .replace(' ', '-')}`}
                          >
                            {task.status}
                          </span>
                        </td>
                        <td>{task.createdDate}</td>
                        <td>
                          <div className="csv-tracker__actions">
                            <button
                              className="csv-tracker__action-btn csv-tracker__action-btn--edit"
                              onClick={() => startEdit(task)}
                              type="button"
                              title="Edit"
                            >
                              <FiEdit2 />
                            </button>
                            <button
                              className="csv-tracker__action-btn csv-tracker__action-btn--delete"
                              onClick={() => deleteTask(task.id)}
                              type="button"
                              title="Delete"
                            >
                              <FiTrash2 />
                            </button>
                          </div>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="csv-tracker__footer">
        <div className="csv-tracker__stats">
          <span className="csv-tracker__stat">
            Total Tasks: <strong>{tasks.length}</strong>
          </span>
          <span className="csv-tracker__stat">
            Completed:
            <strong>
              {tasks.filter((t) => t.status === 'Done').length}
            </strong>
          </span>
        </div>
        <button
          className="csv-tracker__btn csv-tracker__btn--export"
          onClick={exportToCSV}
          type="button"
        >
          <FiDownload /> Export to CSV
        </button>
      </div>
    </div>
  );
};

CSVTracker.propTypes = {};
