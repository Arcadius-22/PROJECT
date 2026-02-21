<?php
session_start();
// If the user isn't logged in OR they aren't an Admin, kick them out
if(!isset($_SESSION['role']) || $_SESSION['role'] !== 'Admin'){
    header("Location: ../login.html");
    exit();
}
?>