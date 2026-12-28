function changeSearchType(type) {
    let searchType = document.getElementById("search-type");
    let searchInput = document.getElementById("Top_textboxSearch");
    switch (type) {
        case "All":
            searchType.innerHTML = "<span class='span-type'><i class='fa-duotone fa-solid fa-magnifying-glass' title='Recherche dans les actualités, les sociétés, les dirigeant et les marchés publics'></i></span>";
            searchInput.placeholder = "Effectuer une recherche par mot clé";
            break;
        case "Actu":
            searchType.innerHTML = "<span class='span-type'><i class='fa-duotone fa-solid fa-newspaper'></i></span>";
            break;
        case "Soc":
            searchType.innerHTML = "<span class='span-type'><i class='fa-duotone fa-solid fa-building'></i></span>";
            break;
        case "Dir":
            searchType.innerHTML = "<span class='span-type'><i class='fa-duotone fa-solid fa-user-vneck'></i></span>";
            break;
        case "MP":
            searchType.innerHTML = "<span class='span-type'><i class='fa-duotone fa-solid fa-landmark' title='Recherche un marché public en saisissant son identifiant'></i></span>";
            searchInput.placeholder = "Rechercher un marché public par son identifiant";
            break;
    }
}