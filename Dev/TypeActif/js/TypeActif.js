$( document ).ready(function() {
    RegisterEvent();
});

function RegisterEvent(){
    $(".ta-clickable").on("click", function(e) {
        ExpandCollapse(e.target);
    });

    $(".type-actif-deploy-all").on("click", function(){
        ExpandCollapseAll();
    });
}

function Toggle(element){
    $(element).toggleClass("ta-collapsed");
    $(element).toggleClass("ta-expanded");
}

function ExpandCollapse(element){
    let taDataFamille = null;
    let taDataLigneContainer = null;
    if(element.className == "ta-data-famille-picto" || element.className == "ta-data-famille-label")
        taDataFamille = element.parentElement.parentElement;
    else if(element.className == "fa-solid fa-chevron-right")
        taDataFamille = element.parentElement.parentElement.parentElement;
    else if(element.className == "ta-clickable")
        taDataFamille = element.parentElement;

    if(taDataFamille != null){
        taDataLigneContainer = taDataFamille.nextElementSibling;
        Toggle(taDataLigneContainer);
    }
}

function ExpandCollapseAll(){
    let elemDeployAllLabel = $(".ta-deploy-all-label");
    let elemDeployAllPicto = $(".ta-deploy-all-picto");
    let isExpanded = false;
    if(elemDeployAllLabel){
        if(elemDeployAllLabel[0].innerText == "Tout déployer")
            isExpanded = false;
        else
            isExpanded = true;

        elemDeployAllLabel[0].innerText = isExpanded ? "Tout déployer" : "Tout replier";
        elemDeployAllPicto[0].innerHTML = isExpanded ? "<i class=\"fa-solid fa-chevron-right closed\"></i>" : "<i class=\"fa-solid fa-chevron-right opened\"></i>";
        if(isExpanded)
            $(".ta-expanded").each(function() {
                Toggle(this);
            });
        else
            $(".ta-collapsed").each(function() {
                Toggle(this);
            });
    }    
}