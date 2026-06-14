<?php
include 'db_connect.php';

$sql = "SELECT l.*, e.name FROM leave_requests l 
        JOIN employees e ON l.emp_id = e.emp_id 
        ORDER BY applied_on DESC";
$result = $conn->query($sql);

$leaves = [];
while ($row = $result->fetch_assoc()) {
    $leaves[] = $row;
}

echo json_encode($leaves);
?>
