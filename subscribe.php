<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $email = filter_var($_POST['email'], FILTER_SANITIZE_EMAIL);

    if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
        // Veritabanına kaydetme işlemi (örnek)
        $file = 'subscribers.txt'; // Basit bir txt dosyası
        file_put_contents($file, $email . PHP_EOL, FILE_APPEND | LOCK_EX);
        echo "Abonelik başarıyla tamamlandı!";
    } else {
        echo "Geçersiz e-posta adresi.";
    }
}
?>
