<?php
include 'db_connect.php';
$emp_id = $_GET['emp_id'];

$sql = "SELECT * FROM leave_requests WHERE emp_id=? ORDER BY applied_on DESC";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $emp_id);
$stmt->execute();
$result = $stmt->get_result();

$leaves = [];
while ($row = $result->fetch_assoc()) {
    $leaves[] = $row;
}

echo json_encode($leaves);
?>
