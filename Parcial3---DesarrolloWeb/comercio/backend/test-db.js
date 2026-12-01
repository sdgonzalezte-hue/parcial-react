const pool = require('./config/db');

async function probarConexion() {
  try {
    const [rows] = await pool.query('SELECT * FROM products');
    console.log('Conexión exitosa. Productos en la tabla:', rows.length);
    console.log(rows);
    process.exit(0);
  } catch (error) {
    console.error('Error al conectar a MySQL:', error.message);
    process.exit(1);
  }
}

probarConexion();