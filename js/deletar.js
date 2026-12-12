document.getElementById("deletar_usuario").addEventListener("click", () => {
    if (confirm("Deseja mesmo deletar este usuário?")) {
        window.location.href = "#"
    }
});