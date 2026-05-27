const db = require('../config/database');

const createTask = async (req, res) => {
  const { title, description } = req.body;
  const userId = req.user.id;

  try {
    const result = await db.query(
      'INSERT INTO tasks (user_id, title, description) VALUES ($1, $2, $3) RETURNING *',
      [userId, title, description || null]
    );

    const task = result.rows[0];

    res.status(201).json({
      success: true,
      message: 'Tạo công việc thành công',
      data: { task }
    });
  } catch (error) {
    throw error;
  }
};

const getTasks = async (req, res) => {
  const userId = req.user.id;
  const { page = 1, limit = 10, completed } = req.query;

  try {
    let query = 'SELECT * FROM tasks WHERE user_id = $1';
    let params = [userId];

    if (completed !== undefined) {
      query += ' AND completed = $2';
      params.push(completed === 'true');
    }

    query += ' ORDER BY created_at DESC';

    const offset = (page - 1) * limit;
    query += ` LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(parseInt(limit), offset);

    const result = await db.query(query, params);

    const countResult = await db.query(
      completed !== undefined 
        ? 'SELECT COUNT(*) FROM tasks WHERE user_id = $1 AND completed = $2'
        : 'SELECT COUNT(*) FROM tasks WHERE user_id = $1',
      completed !== undefined ? [userId, completed === 'true'] : [userId]
    );

    const totalTasks = parseInt(countResult.rows[0].count);
    const totalPages = Math.ceil(totalTasks / limit);

    res.json({
      success: true,
      data: {
        tasks: result.rows,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalTasks,
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    throw error;
  }
};

const getTask = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const result = await db.query(
      'SELECT * FROM tasks WHERE id = $1 AND user_id = $2',
      [id, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc'
      });
    }

    res.json({
      success: true,
      data: {
        task: result.rows[0]
      }
    });
  } catch (error) {
    throw error;
  }
};

const updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description, completed } = req.body;
  const userId = req.user.id;

  try {
    let query = 'UPDATE tasks SET';
    const updates = [];
    const values = [];
    let paramCount = 1;

    if (title !== undefined) {
      updates.push(`title = $${paramCount++}`);
      values.push(title);
    }
    if (description !== undefined) {
      updates.push(`description = $${paramCount++}`);
      values.push(description);
    }
    if (completed !== undefined) {
      updates.push(`completed = $${paramCount++}`);
      values.push(completed === 'true' || completed === true);
    }

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Không có trường nào để cập nhật'
      });
    }

    query += ' ' + updates.join(', ');
    query += ` WHERE id = $${paramCount} AND user_id = $${paramCount + 1}`;
    values.push(id, userId);
    query += ' RETURNING *';

    const result = await db.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc'
      });
    }

    res.json({
      success: true,
      message: 'Cập nhật công việc thành công',
      data: {
        task: result.rows[0]
      }
    });
  } catch (error) {
    throw error;
  }
};

const deleteTask = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const result = await db.query(
      'DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING *',
      [id, userId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc'
      });
    }

    res.json({
      success: true,
      message: 'Xóa công việc thành công'
    });
  } catch (error) {
    throw error;
  }
};

const searchTasks = async (req, res) => {
  const userId = req.user.id;
  const { q, page = 1, limit = 10 } = req.query;

  if (!q || q.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Từ khóa tìm kiếm là bắt buộc'
    });
  }

  try {
    const searchTerm = `%${q}%`;
    const offset = (page - 1) * limit;

    const result = await db.query(
      'SELECT * FROM tasks WHERE user_id = $1 AND (title ILIKE $2 OR description ILIKE $2) ORDER BY created_at DESC LIMIT $3 OFFSET $4',
      [userId, searchTerm, parseInt(limit), offset]
    );

    const countResult = await db.query(
      'SELECT COUNT(*) FROM tasks WHERE user_id = $1 AND (title ILIKE $2 OR description ILIKE $2)',
      [userId, searchTerm]
    );

    const totalTasks = parseInt(countResult.rows[0].count);
    const totalPages = Math.ceil(totalTasks / limit);

    res.json({
      success: true,
      data: {
        tasks: result.rows,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalTasks,
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    throw error;
  }
};

module.exports = {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  searchTasks
};