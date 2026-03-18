function handleSubscribe(event) {
    event.preventDefault();
    const email = document.getElementById("email").value;
    const responseMessage = document.getElementById("responseMessage");

    fetch("https://api.orneksite.com/subscribe", { // API URL'inizi buraya girin
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
    })
        .then((response) => response.json())
        .then((data) => {
            if (data.success) {
                responseMessage.textContent = "Abonelik başarıyla tamamlandı!";
                responseMessage.style.color = "green";
            } else {
                responseMessage.textContent = "Bir hata oluştu. Lütfen tekrar deneyin.";
                responseMessage.style.color = "red";
            }
        })
        .catch((error) => {
            responseMessage.textContent = "Sunucuyla bağlantı kurulamadı.";
            responseMessage.style.color = "red";
        });
}
