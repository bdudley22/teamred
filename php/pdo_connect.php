
<?php

$host = "localhost";
$dbname = "CSC355FA26Bank";
$username = "cbd2821";
$password = "al0WNvrDkvuJ4h";

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $username,
        $password
    );

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

} catch (PDOException $e) {
    die("Database connection failed: " . $e->getMessage());
}

?>

