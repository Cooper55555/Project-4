function copyCode(button) {
    const codeId = button.dataset.copy;
    const code = document.getElementById(codeId).textContent;
    navigator.clipboard.writeText(code);
}

function filterFunction() {
    const input = document.getElementById("filter").value.toLowerCase();
    const cards = document.querySelectorAll(".Pack-Card");
    cards.forEach(card => {
        const text = card.innerText.toLowerCase();
        if (text.includes(input)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
      }
  });
}