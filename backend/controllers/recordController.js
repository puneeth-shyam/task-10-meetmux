const db = require('../config/db');

exports.createRecord = async (req, res, next) => {
  try {
    const { name, status, category_id, description } = req.body;
    const result = await db.query(
      'INSERT INTO records (name, status, category_id, description) VALUES ($1, $2, $3, $4) RETURNING id',
      [name, status, category_id, description]
    );
    res.status(201).json({ id: result.rows[0].id, name, status, category_id, description });
  } catch (error) {
    next(error);
  }
};

exports.getRecords = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, searchId, status, category } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT r.*, c.name as category_name 
      FROM records r 
      LEFT JOIN categories c ON r.category_id = c.id
      WHERE 1=1
    `;
    const queryParams = [];
    let paramIndex = 1;

    if (search) {
      query += ` AND r.name ILIKE $${paramIndex++}`;
      queryParams.push(`%${search}%`);
    }
    if (searchId) {
      query += ` AND r.id = $${paramIndex++}`;
      queryParams.push(searchId);
    }
    if (status) {
      query += ` AND r.status = $${paramIndex++}`;
      queryParams.push(status);
    }
    if (category) {
      query += ` AND r.category_id = $${paramIndex++}`;
      queryParams.push(category);
    }

    query += ` ORDER BY r.created_at DESC LIMIT $${paramIndex++} OFFSET $${paramIndex++}`;
    queryParams.push(parseInt(limit), parseInt(offset));

    const result = await db.query(query, queryParams);

    // Get total count
    let countQuery = `SELECT COUNT(*) as total FROM records r WHERE 1=1`;
    const countParams = [];
    let countParamIndex = 1;
    if (search) { countQuery += ` AND r.name ILIKE $${countParamIndex++}`; countParams.push(`%${search}%`); }
    if (searchId) { countQuery += ` AND r.id = $${countParamIndex++}`; countParams.push(searchId); }
    if (status) { countQuery += ` AND r.status = $${countParamIndex++}`; countParams.push(status); }
    if (category) { countQuery += ` AND r.category_id = $${countParamIndex++}`; countParams.push(category); }

    const countResult = await db.query(countQuery, countParams);
    const totalRecords = parseInt(countResult.rows[0].total, 10);

    res.json({
      data: result.rows,
      pagination: {
        total: totalRecords,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(totalRecords / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.getRecordById = async (req, res, next) => {
  try {
    const result = await db.query(
      'SELECT r.*, c.name as category_name FROM records r LEFT JOIN categories c ON r.category_id = c.id WHERE r.id = $1',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Record not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

exports.updateRecord = async (req, res, next) => {
  try {
    const { name, status, category_id, description } = req.body;
    const result = await db.query(
      'UPDATE records SET name = $1, status = $2, category_id = $3, description = $4, updated_at = CURRENT_TIMESTAMP WHERE id = $5',
      [name, status, category_id, description, req.params.id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Record not found' });
    }
    res.json({ message: 'Record updated successfully' });
  } catch (error) {
    next(error);
  }
};

exports.deleteRecord = async (req, res, next) => {
  try {
    const result = await db.query('DELETE FROM records WHERE id = $1', [req.params.id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Record not found' });
    }
    res.json({ message: 'Record deleted successfully' });
  } catch (error) {
    next(error);
  }
};
