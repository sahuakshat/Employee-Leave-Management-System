<?php
include 'db_connect.php';

$leave_id = $_POST['leave_id'];
$status = $_POST['status'];

$sql = "UPDATE leave_requests SET status=? WHERE leave_id=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("si", $status, $leave_id);

if ($stmt->execute()) echo json_encode(["status" => "success"]);
else echo json_encode(["status" => "error"]);
?>
