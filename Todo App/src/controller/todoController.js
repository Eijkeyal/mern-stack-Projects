import db from "../config/db.js";

export const createTodo = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Title is required",
      });
    }

    const todo = await db.todo.create({
      data: {
        title,
        description,
        status,
        priority,
        dueDate: new Date(dueDate),
        userId: req.user.userId,
      },
    });

    res.status(201).json({
      success: true,
      data: todo,
      message: "Todo created successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

export const getAllTodos = async (req, res) => {
  try {
    const { status, priority, search } = req.query;

    const where = {
      userId: req.user.userId,
    };

    if (status) where.status = status;
    if (priority) where.priority = priority;

    if (search) {
      where.OR = [
        {
          title: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          description: {
            contains: search,
            mode: "insensitive",
          },
        },
      ];
    }

    const todos = await db.todo.findMany({
      where,
      orderBy: {
        createdAt: "desc",
      },
    });

    res.status(200).json({
      success: true,
      count: todos.length,
      data: todos,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

export const getTodoById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid todo ID format",
      });
    }

    const todo = await db.todo.findFirst({
      where: {
        id,
        userId: req.user.userId,
      },
    });

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { title, description, status, priority, dueDate } = req.body;

    if (!Number.isInteger(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid todo ID format",
      });
    }

    const existingTodo = await db.todo.findFirst({
      where: {
        id,
        userId: req.user.userId,
      },
    });

    if (!existingTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    const todo = await db.todo.update({
      where: { id },
      data: {
        title,
        description,
        status,
        priority,
        dueDate: dueDate ? new Date(dueDate) : undefined,
      },
    });

    res.status(200).json({
      success: true,
      data: todo,
      message: "Todo updated successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid todo ID format",
      });
    }

    const existingTodo = await db.todo.findFirst({
      where: {
        id,
        userId: req.user.userId,
      },
    });

    if (!existingTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    await db.todo.delete({
      where: { id },
    });

    res.status(200).json({
      success: true,
      data: {},
      message: "Todo deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

export const updateTodoStatus = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;

    const validStatuses = ["Pending", "in_progress", "Completed"];

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required",
      });
    }

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(", ")}`,
      });
    }

    if (!Number.isInteger(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid todo ID format",
      });
    }

    const existingTodo = await db.todo.findFirst({
      where: {
        id,
        userId: req.user.userId,
      },
    });

    if (!existingTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    const todo = await db.todo.update({
      where: { id },
      data: { status },
    });

    res.status(200).json({
      success: true,
      data: todo,
      message: `Todo status updated to "${status}" successfully`,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};
