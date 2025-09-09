const Todo = require('../models/Todo');

const todoController = {
  getAllTodos: (req, res) => {
    try {
      const { 
        textSearch = '', 
        pageSize = 10, 
        page = 1, 
        orderBy = 'createdAt', 
        orderDirection = 'desc' 
      } = req.query;

      let todos = Todo.getAll();
      
      // Text search functionality
      if (textSearch) {
        const searchTerm = textSearch.toLowerCase();
        todos = todos.filter(todo => 
          todo.title.toLowerCase().includes(searchTerm) ||
          todo.description.toLowerCase().includes(searchTerm)
        );
      }

      // Sorting
      const validOrderFields = ['id', 'title', 'description', 'complete', 'createdAt', 'updatedAt'];
      const validDirections = ['asc', 'desc'];
      
      const sortField = validOrderFields.includes(orderBy) ? orderBy : 'createdAt';
      const sortDirection = validDirections.includes(orderDirection.toLowerCase()) ? orderDirection.toLowerCase() : 'desc';
      
      todos.sort((a, b) => {
        let aVal = a[sortField];
        let bVal = b[sortField];
        
        // Handle different data types
        if (typeof aVal === 'string') {
          aVal = aVal.toLowerCase();
          bVal = bVal.toLowerCase();
        }
        
        if (sortDirection === 'asc') {
          return aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
        } else {
          return aVal < bVal ? 1 : aVal > bVal ? -1 : 0;
        }
      });

      // Pagination
      const pageNum = Math.max(1, parseInt(page));
      const pageSizeNum = Math.max(1, Math.min(100, parseInt(pageSize))); // Max 100 items per page
      const totalItems = todos.length;
      const totalPages = Math.ceil(totalItems / pageSizeNum);
      const startIndex = (pageNum - 1) * pageSizeNum;
      const endIndex = startIndex + pageSizeNum;
      
      const paginatedTodos = todos.slice(startIndex, endIndex);

      res.status(200).json({
        success: true,
        data: paginatedTodos,
        pagination: {
          currentPage: pageNum,
          pageSize: pageSizeNum,
          totalItems: totalItems,
          totalPages: totalPages,
          hasNextPage: pageNum < totalPages,
          hasPrevPage: pageNum > 1
        },
        filters: {
          textSearch: textSearch,
          orderBy: sortField,
          orderDirection: sortDirection
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  getTodoById: (req, res) => {
    try {
      const { id } = req.params;
      const todo = Todo.getById(id);
      
      if (!todo) {
        return res.status(404).json({
          success: false,
          message: 'Todo not found'
        });
      }
      
      res.status(200).json({
        success: true,
        data: todo
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  createTodo: (req, res) => {
    try {
      const { title, description } = req.body;
      
      if (!title || !description) {
        return res.status(400).json({
          success: false,
          message: 'Title and description are required'
        });
      }
      
      if (title.trim() === '' || description.trim() === '') {
        return res.status(400).json({
          success: false,
          message: 'Title and description cannot be empty'
        });
      }
      
      const todo = Todo.create(title.trim(), description.trim());
      
      res.status(201).json({
        success: true,
        data: todo,
        message: 'Todo created successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  updateTodo: (req, res) => {
    try {
      const { id } = req.params;
      const { title, description, complete } = req.body;
      
      const existingTodo = Todo.getById(id);
      if (!existingTodo) {
        return res.status(404).json({
          success: false,
          message: 'Todo not found'
        });
      }
      
      if (title !== undefined && (!title || title.trim() === '')) {
        return res.status(400).json({
          success: false,
          message: 'Title cannot be empty'
        });
      }
      
      if (description !== undefined && (!description || description.trim() === '')) {
        return res.status(400).json({
          success: false,
          message: 'Description cannot be empty'
        });
      }
      
      const updateData = {};
      if (title !== undefined) updateData.title = title.trim();
      if (description !== undefined) updateData.description = description.trim();
      if (complete !== undefined) updateData.complete = Boolean(complete);
      
      const updatedTodo = Todo.update(id, updateData);
      
      res.status(200).json({
        success: true,
        data: updatedTodo,
        message: 'Todo updated successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  deleteTodo: (req, res) => {
    try {
      const { id } = req.params;
      
      const deleted = Todo.delete(id);
      
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Todo not found'
        });
      }
      
      res.status(200).json({
        success: true,
        message: 'Todo deleted successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }
};

module.exports = todoController;