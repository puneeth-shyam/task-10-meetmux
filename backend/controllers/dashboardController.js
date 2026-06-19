const db = require('../config/db');

exports.getAnalytics = async (req, res, next) => {
  try {
    // Basic counts
    const totalResult = await db.query('SELECT COUNT(*) as total FROM records');
    const activeResult = await db.query('SELECT COUNT(*) as total FROM records WHERE status = \'Active\'');
    const completedResult = await db.query('SELECT COUNT(*) as total FROM records WHERE status = \'Completed\'');
    const pendingResult = await db.query('SELECT COUNT(*) as total FROM records WHERE status = \'Pending\'');

    // Status Distribution
    const statusDistResult = await db.query('SELECT status, COUNT(*) as count FROM records GROUP BY status');

    // Category Distribution
    const categoryDistResult = await db.query(`
      SELECT c.name as category, COUNT(r.id) as count 
      FROM categories c 
      LEFT JOIN records r ON c.id = r.category_id 
      GROUP BY c.id, c.name
    `);

    // Monthly Trend
    const monthlyTrendResult = await db.query(`
      SELECT TO_CHAR(created_at, 'YYYY-MM') as month, COUNT(*) as count 
      FROM records 
      GROUP BY TO_CHAR(created_at, 'YYYY-MM') 
      ORDER BY month ASC 
      LIMIT 12
    `);

    res.json({
      totalRecords: parseInt(totalResult.rows[0].total, 10),
      activeRecords: parseInt(activeResult.rows[0].total, 10),
      completedRecords: parseInt(completedResult.rows[0].total, 10),
      pendingRecords: parseInt(pendingResult.rows[0].total, 10),
      statusDistribution: statusDistResult.rows.map(row => ({ status: row.status, count: parseInt(row.count, 10) })),
      categoryDistribution: categoryDistResult.rows.map(row => ({ category: row.category, count: parseInt(row.count, 10) })),
      monthlyTrend: monthlyTrendResult.rows.map(row => ({ month: row.month, count: parseInt(row.count, 10) }))
    });
  } catch (error) {
    next(error);
  }
};
