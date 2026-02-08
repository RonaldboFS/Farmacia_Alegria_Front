fetch(`https://apialegria-production.up.railway.app/api/funcionarios/${id}`, {
    method: "DELETE",
    headers: {
        "perfil": localStorage.getItem("perfil")
    }
});