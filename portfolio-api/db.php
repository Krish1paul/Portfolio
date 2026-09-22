<?php
// Database configuration
$host = 'localhost';
$username = 'root';
$password = '';
$database = 'portfolio_db';
$charset = 'utf8mb4';

return [
    'host' => $host,
    'username' => $username,
    'password' => $password,
    'database' => $database,
    'charset' => $charset,
    'dsn' => "mysql:host=$host;dbname=$database;charset=$charset"
];
?>