const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }

  if (err.code === '23505') {
    return res.status(409).json({
      success: false,
      message: 'Tài nguyên đã tồn tại'
    });
  }

  res.status(500).json({
    success: false,
    message: 'Lỗi máy chủ nội bộ'
  });
};

module.exports = { errorHandler };