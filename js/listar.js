const res = await fetch("https://apialegria-production.up.railway.app/api/funcionarios", {
    headers: {
        "perfil": localStorage.getItem("perfil")
    }
});