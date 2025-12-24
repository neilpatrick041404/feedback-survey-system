const db = require("../config/db");

class Feedback {

  static create(data, callback) {
    const sql = `
      INSERT INTO feedback (name, email, type, message)
      VALUES (?, ?, ?, ?)
    `;

    db.query(
      sql,
      [data.name, data.email, data.type, data.message],
      callback
    );
  }

  static findAll(callback) {
    const sql = "SELECT * FROM feedback ORDER BY created_at DESC";
    db.query(sql, callback);
  }

  static deleteById(id, callback) {
    const sql = "DELETE FROM feedback WHERE id = ?";
    db.query(sql, [id], callback);
  }
}

module.exports = Feedback;
