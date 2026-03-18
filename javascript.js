document.addEventListener("DOMContentLoaded", function () {
  const toggleButton = document.querySelector(".toggle-button");
  const contentList = document.querySelector(".content-headings .list-group");

  toggleButton.addEventListener("click", function () {
      const isOpen = toggleButton.classList.contains("open");

      if (isOpen) {
          contentList.style.maxHeight = "120px"; // Başlangıç boyutuna geri dön
      } else {
          contentList.style.maxHeight = "500px"; // Daha büyük bir değer koyabilirsiniz
      }

      toggleButton.classList.toggle("open");
  });
});
