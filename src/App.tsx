import React, { useState, useEffect } from 'react';
import { Trash2, Edit2, Check, X, Plus, Search, Calendar, Tag, AlertCircle, Filter } from 'lucide-react';
import './App.css';

// Type definitions
interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  category: string;
  dueDate: string;
  createdAt: string;
}

type FilterType = 'all' | 'active' | 'completed';
type SortType = 'date' | 'priority' | 'category';

const STORAGE_KEY = 'react-typescript-todos';
const CATEGORIES = ['Kişisel', 'İş', 'Alışveriş', 'Sağlık', 'Eğitim', 'Diğer'];

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState<string>('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedPriority, setSelectedPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [selectedDueDate, setSelectedDueDate] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortType>('date');

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setTodos(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse todos from localStorage');
      }
    }
  }, []);

  // Save to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (): void => {
    if (inputText.trim()) {
      const newTodo: Todo = {
        id: Date.now().toString(),
        text: inputText.trim(),
        completed: false,
        priority: selectedPriority,
        category: selectedCategory || 'Diğer',
        dueDate: selectedDueDate,
        createdAt: new Date().toISOString(),
      };
      setTodos([...todos, newTodo]);
      setInputText('');
      setSelectedDueDate('');
    }
  };

  const deleteTodo = (id: string): void => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleComplete = (id: string): void => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const startEdit = (todo: Todo): void => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (): void => {
    if (editText.trim() && editingId) {
      setTodos(todos.map(todo =>
        todo.id === editingId ? { ...todo, text: editText.trim() } : todo
      ));
      setEditingId(null);
      setEditText('');
    }
  };

  const cancelEdit = (): void => {
    setEditingId(null);
    setEditText('');
  };

  const clearFilters = (): void => {
    setSearchTerm('');
    setFilter('all');
    setSelectedCategory('');
  };

  // Filtering and sorting logic
  const getFilteredAndSortedTodos = (): Todo[] => {
    let filtered = [...todos];

    // Filter by completion status
    if (filter === 'active') {
      filtered = filtered.filter(todo => !todo.completed);
    } else if (filter === 'completed') {
      filtered = filtered.filter(todo => todo.completed);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(todo =>
        todo.text.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(todo => todo.category === selectedCategory);
    }

    // Sort
    return filtered.sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else if (sortBy === 'priority') {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      } else if (sortBy === 'category') {
        return a.category.localeCompare(b.category);
      }
      return 0;
    });
  };

  const getPriorityColor = (priority: string): string => {
    switch (priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return '';
    }
  };

  const getPriorityLabel = (priority: string): string => {
    switch (priority) {
      case 'high': return 'Yüksek';
      case 'medium': return 'Orta';
      case 'low': return 'Düşük';
      default: return priority;
    }
  };

  const isOverdue = (dueDate: string): boolean => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
  };

  const filteredTodos = getFilteredAndSortedTodos();
  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <h1 className="header-title">📝 Yapılacaklar Listesi</h1>
        <p className="header-subtitle">React TypeScript ile gelişmiş görev yönetimi</p>
        
        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card stat-total">
            <div className="stat-number">{stats.total}</div>
            <div className="stat-label">Toplam</div>
          </div>
          <div className="stat-card stat-completed">
            <div className="stat-number">{stats.completed}</div>
            <div className="stat-label">Tamamlandı</div>
          </div>
          <div className="stat-card stat-active">
            <div className="stat-number">{stats.active}</div>
            <div className="stat-label">Aktif</div>
          </div>
        </div>
      </header>

      {/* Add Todo Section */}
      <section className="add-todo-section">
        <h2 className="section-title">Yeni Görev Ekle</h2>
        <div className="add-todo-form">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            placeholder="Görev açıklaması girin..."
            className="todo-input"
          />
          
          <div className="form-row">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="form-select"
            >
              <option value="">Kategori Seçin</option>
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value as 'low' | 'medium' | 'high')}
              className="form-select"
            >
              <option value="low">Düşük Öncelik</option>
              <option value="medium">Orta Öncelik</option>
              <option value="high">Yüksek Öncelik</option>
            </select>
            
            <input
              type="date"
              value={selectedDueDate}
              onChange={(e) => setSelectedDueDate(e.target.value)}
              className="form-select"
            />
          </div>
          
          <button onClick={addTodo} className="btn-add">
            <Plus size={20} />
            <span>Görev Ekle</span>
          </button>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="filters-section">
        <div className="filters-grid">
          {/* Search */}
          <div className="search-box">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Ara..."
              className="search-input"
            />
          </div>

          {/* Filter by status */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as FilterType)}
            className="form-select"
          >
            <option value="all">Tüm Görevler</option>
            <option value="active">Aktif Görevler</option>
            <option value="completed">Tamamlananlar</option>
          </select>

          {/* Sort by */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortType)}
            className="form-select"
          >
            <option value="date">Tarihe Göre</option>
            <option value="priority">Önceliğe Göre</option>
            <option value="category">Kategoriye Göre</option>
          </select>

          {/* Category filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="form-select"
          >
            <option value="">Tüm Kategoriler</option>
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {/* Clear filters */}
          <button onClick={clearFilters} className="btn-clear">
            <Filter size={18} />
            <span>Temizle</span>
          </button>
        </div>
      </section>

      {/* Todo List */}
      <section className="todo-list-section">
        <h2 className="section-title">
          Görevler ({filteredTodos.length})
        </h2>
        
        {filteredTodos.length === 0 ? (
          <div className="empty-state">
            <Tag size={48} className="empty-icon" />
            <p className="empty-title">Henüz görev yok!</p>
            <p className="empty-subtitle">Yukarıdan yeni bir görev ekleyerek başlayın.</p>
          </div>
        ) : (
          <div className="todo-list">
            {filteredTodos.map(todo => (
              <div
                key={todo.id}
                className={`todo-item ${todo.completed ? 'completed' : ''}`}
              >
                {editingId === todo.id ? (
                  <div className="edit-container">
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && saveEdit()}
                      className="edit-input"
                      autoFocus
                    />
                    <button onClick={saveEdit} className="btn-save">
                      <Check size={20} />
                    </button>
                    <button onClick={cancelEdit} className="btn-cancel">
                      <X size={20} />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="todo-content">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleComplete(todo.id)}
                        className="todo-checkbox"
                      />
                      
                      <div className="todo-details">
                        <div className="todo-text">{todo.text}</div>
                        
                        <div className="todo-tags">
                          <span className={`tag ${getPriorityColor(todo.priority)}`}>
                            {getPriorityLabel(todo.priority)}
                          </span>
                          
                          <span className="tag tag-category">
                            {todo.category}
                          </span>
                          
                          {todo.dueDate && (
                            <span className={`tag tag-date ${isOverdue(todo.dueDate) && !todo.completed ? 'overdue' : ''}`}>
                              <Calendar size={12} />
                              <span>{new Date(todo.dueDate).toLocaleDateString('tr-TR')}</span>
                              {isOverdue(todo.dueDate) && !todo.completed && (
                                <AlertCircle size={12} />
                              )}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="todo-actions">
                      <button onClick={() => startEdit(todo)} className="btn-icon btn-edit">
                        <Edit2 size={18} />
                      </button>
                      <button onClick={() => deleteTodo(todo.id)} className="btn-icon btn-delete">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>React TypeScript Todo List • localStorage ile veriler tarayıcınızda saklanır</p>
      </footer>
    </div>
  );
};

export default App;
