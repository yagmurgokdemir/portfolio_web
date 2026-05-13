<?php
$host = 'localhost';
$dbname = 'portfolio_db';
$username = 'root';
$password = 'root'; // MAMP varsayılan şifresi 'root'tur.

try {
    // PDO ile veritabanına bağlanıyoruz
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    
    // Hata modunu exception olarak ayarlıyoruz
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
} catch(PDOException $e) {
    die("Veritabanı bağlantı hatası: " . $e->getMessage());
}
?>
