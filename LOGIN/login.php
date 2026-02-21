<?php
session_start();
include "config.php";

$email = $_POST['email'];
$password = $_POST['password'];

$sql = "SELECT * FROM users WHERE email='$email'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc();

    if (password_verify($password, $user['password'])) {
        $_SESSION['user'] = $user['fullname'];
        $_SESSION['role'] = $user['role'];
        echo $user['role'];
    } else {
        echo "invalid";
    }
} else {
    echo "invalid";
}
?>
