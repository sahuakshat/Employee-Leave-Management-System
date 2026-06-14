<?php
include 'db_connect.php';

$email = $_POST['email'];
$password = $_POST['password'];
$role = $_POST['role'];

$sql = "SELECT * FROM employees WHERE email=? AND password=? AND role=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("sss", $email, $password, $role);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc();
    echo json_encode(["status" => "success", "role" => $user['role'], "emp_id" => $user['emp_id']]);
} else {
    echo json_encode(["status" => "error"]);
}
?>
