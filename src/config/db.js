import mysql from 'mysql2/promise';

export const db = await mysql.createConnection({
  host: '127.0.0.1',
  user: 'root',
  password: '',
  database: 'node'
});

console.log("MySQL Connected");
