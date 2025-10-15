import { pool } from './db/connection.js';

async function testConnection() {
  try {
    const result = await pool.query('SELECT NOW()');
    console.log('✅ Conexión exitosa a Render:', result.rows[0]);
  } catch (err) {
    console.error('❌ Error al conectar a Render:', err);
  } finally {
    pool.end();
  }
}

testConnection();
