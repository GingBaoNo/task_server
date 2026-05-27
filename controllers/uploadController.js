const db = require('../config/database');

const uploadAvatar = async (req, res) => {
  const userId = req.user.id;

  if (!req.fileUrl) {
    return res.status(400).json({
      success: false,
      message: 'Không có file nào được tải lên'
    });
  }

  try {
    const result = await db.query(
      'UPDATE users SET avatar = $1 WHERE id = $2 RETURNING id, name, email, avatar',
      [req.fileUrl, userId]
    );

    res.json({
      success: true,
      message: 'Tải avatar lên thành công',
      data: {
        user: result.rows[0]
      }
    });
  } catch (error) {
    throw error;
  }
};

const uploadTaskFile = async (req, res) => {
  const { taskId } = req.params;
  const userId = req.user.id;

  if (!req.fileUrl) {
    return res.status(400).json({
      success: false,
      message: 'Không có file nào được tải lên'
    });
  }

  try {
    const result = await db.query(
      'UPDATE tasks SET image_url = $1 WHERE id = $2 AND user_id = $3 RETURNING *',
      [req.fileUrl, taskId, userId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc'
      });
    }

    res.json({
      success: true,
      message: 'Tải file lên thành công',
      data: {
        task: result.rows[0]
      }
    });
  } catch (error) {
    throw error;
  }
};

module.exports = {
  uploadAvatar,
  uploadTaskFile
};