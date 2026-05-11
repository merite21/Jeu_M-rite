<?php

include 'db.php';

$coins = $_POST['coins'];
$level = $_POST['level'];

$sql = "INSERT INTO scores(coins, level)
VALUES('$coins','$level')";

if(mysqli_query($conn, $sql)){
    echo "Succès";
}else{
    echo "Erreur";
}

?>