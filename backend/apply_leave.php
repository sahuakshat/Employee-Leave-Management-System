<?php
include 'db_connect.php';

$emp_id = $_POST['emp_id'];
$start_date = $_POST['start_date'];
$end_date = $_POST['end_date'];
$type = $_POST['type'];
$reason = $_POST['reason'];

$sql = "INSERT INTO leave_requests (emp_id, start_date, end_date, type, reason)
        VALUES (?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("issss", $emp_id, $start_date, $end_date, $type, $reason);

if ($stmt->execute()) echo json_encode(["status" => "success"]);
else echo json_encode(["status" => "error"]);
?>
