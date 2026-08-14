import mysql from 'mysql2/promise'

export const pool = mysql.createPool({
    host:'localhost',
    user:'root',
    password:'PROCESS.ENV.DB_PASSWORD',
    database:'Task_Management',
    waitForConnections:true,
    connectionLimit:10,
    queueLimit:0
})





