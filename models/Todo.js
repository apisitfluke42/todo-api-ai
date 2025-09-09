let globalId = 1;
let todos = [];

class Todo {
  constructor(title, description) {
    this.id = globalId++;
    this.title = title;
    this.description = description;
    this.complete = false;
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
  }

  static getAll() {
    return todos;
  }

  static getById(id) {
    return todos.find(todo => todo.id === parseInt(id));
  }

  static create(title, description) {
    const todo = new Todo(title, description);
    todos.push(todo);
    return todo;
  }

  static update(id, updateData) {
    const todoIndex = todos.findIndex(todo => todo.id === parseInt(id));
    if (todoIndex === -1) {
      return null;
    }

    const todo = todos[todoIndex];
    
    if (updateData.title !== undefined) todo.title = updateData.title;
    if (updateData.description !== undefined) todo.description = updateData.description;
    if (updateData.complete !== undefined) todo.complete = updateData.complete;
    
    todo.updatedAt = new Date().toISOString();
    
    return todo;
  }

  static delete(id) {
    const todoIndex = todos.findIndex(todo => todo.id === parseInt(id));
    if (todoIndex === -1) {
      return false;
    }
    
    todos.splice(todoIndex, 1);
    return true;
  }
}

module.exports = Todo;