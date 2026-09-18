const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: '193.203.166.217',
  user: 'u476185082_comunife_admin',
  password: 'Genesis2099*+-',
  database: 'u476185082_comunife_web'
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to db:', err.code, err.sqlMessage);
    return;
  }
  console.log('Successfully connected to DB');
  connection.end();
});
