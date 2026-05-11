<?php

$host = "localhost";
$user = "root";
$password = "";
$database = "wordgame";

$conn = mysqli_connect($host, $user, $password, $database);

if(!$conn){
    die("Connexion échouée");
}

?>