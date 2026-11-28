
<?php

require_once "/home/cbd2821/pdo_connect.php";

$sql = "SHOW TABLES";
$stmt = $pdo->query($sql);

echo "<h2>CSC355FA26Bank Tables</h2>";

while ($row = $stmt->fetch(PDO::FETCH_NUM)) {
    echo $row[0] . "<br>";
}

?>
