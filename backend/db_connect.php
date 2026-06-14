<?php
$host = "localhost";
$user = "root";
$pass = "";
$db = "leave_management";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Database Connection Failed: " . $conn->connect_error);
}
?>
