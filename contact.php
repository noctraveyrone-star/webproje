<?php
// Form verilerini al
$name = htmlspecialchars($_POST['name']);
$email = htmlspecialchars($_POST['email']);
$subject = htmlspecialchars($_POST['subject']);
$message = htmlspecialchars($_POST['message']);

// E-posta alıcısı (kendi e-posta adresinizi girin)
$to = "matursena@gmail.com"; // Burayı kendi e-posta adresinizle değiştirin
$email_subject = "Yeni İletişim Formu Mesajı: $subject";
$email_body = "Ad: $name\nE-posta: $email\n\nMesaj:\n$message";

// E-posta başlıkları
$headers = "From: $email\r\n";
$headers .= "Reply-To: $email\r\n";

// E-postayı gönder
if (mail($to, $email_subject, $email_body, $headers)) {
    echo "<div style='text-align: center; padding: 20px; background: #7cc576; color: white; border-radius: 5px; margin: 20px auto; width: 50%;'>Mesajınız iletilmiştir. Teşekkür ederiz!</div>";
} else {
    echo "<div style='text-align: center; padding: 20px; background: #ed3c0d; color: white; border-radius: 5px; margin: 20px auto; width: 50%;'>Mesaj gönderilemedi. Lütfen tekrar deneyin.</div>";
}
?>
