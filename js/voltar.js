
function voltar() {
    const perfil = localStorage.getItem("perfil");

    if (perfil === "admin") {
        window.location.href = "admin.html";
    } else {
        window.location.href = "funcionario.html";
    }
}
