function pageReady(jQuery) {
    loadJson();    
}

const _sourceJson = '[{"UniqueId":"2e6492cd-4101-4a71-af9e-1d85cf1d520d","LabelNode":"AWS-MPI-1197658-LOT-1.zip","Children":[],"HasFileDescendant":false},{"UniqueId":"60a9593b-d97f-4726-aaab-909088ae6dfb","LabelNode":"AWS-MPI-1197658-LOT-2.zip","Children":[],"HasFileDescendant":false},{"UniqueId":"5569d5f8-5b33-411a-8c4c-0afabd56eb83","LabelNode":"MPI1197658_AAPC.pdf","Children":[],"HasFileDescendant":false}]';
/***************************************************************************************************************
 * AUTEUR       : Alexandre Rangé
 * DATE         : 09/11/2022
 * DESCRIPTION  : Gestion des évènements sur le contrôles
 ***************************************************************************************************************/
function addEvent(){
    //#region Evenements liés au collapse de la liste
    $("div.caret").on("click", function() {   
        this.parentElement.parentElement.querySelector("ul.nested").classList.toggle("active");
        this.classList.toggle("caret-down");
    }); 
    $("div.libDceCaret").on("click", function() {
        this.nextSibling.click();
    }); 
    //#endregion

    //#region Evenement liés au cochage décochage
    $("input.isParent").change(function () { //Cochage d'un noeud et de ces sous élément.
        CheckUnCheckNodeAndLeaf(this);
    });

    $("input.isLeaf").change(function () {
        CheckLeaf(this);
    });

    $("input.checkAll").change(function () {
        let isChecked = $(this).is(":checked");
        $("input.dceCheckBox").not("[id*='@']").each(function () { //On parcours toutes les checkbox commencant par le même ID que le noeud courant afin de les cocher/décocher
            $(this).prop({
                indeterminate: false,
                checked: isChecked
            });
            $(this).trigger("change");
        }); 
    });
    //#endregion
}
/***************************************************************************************************************
 * AUTEUR       : Alexandre Rangé
 * DATE         : 09/11/2022
 * DESCRIPTION  : Gestion du cochage d'un noeud et de ces sous élément
 ***************************************************************************************************************/
function CheckUnCheckNodeAndLeaf(me){    
    let startChar = 0;
    let isChecked = $(me).is(":checked");
    if(me.id.indexOf("@") >=0)
        startChar = me.id.indexOf("@") + 1 ;
    let idInput = "input[id^='" + me.id.substring(startChar) + "']";

    let descendant = $(idInput).not("[id='"+ me.id +"']");
    if(me.id.indexOf("@") >=0)
        descendant = $(idInput) ;

    descendant.each(function () { //On parcours toutes les checkbox commencant par le même ID que le noeud courant afin de les cocher/décocher
        $(this).prop({
            indeterminate: false,
            checked: isChecked
        });
        $(this).trigger("change");
    });  
}

function temp(){

}
/***************************************************************************************************************
 * AUTEUR       : Alexandre Rangé
 * DATE         : 09/11/2022
 * DESCRIPTION  : Gestion du cochage d'une feuille
 ***************************************************************************************************************/
function CheckLeaf(me){
    let isChecked = $(me).is(":checked");
    if(me.id.indexOf("@") >=0){ //Si il y a un @ dans l'id c'est qu'il y a un parent alors on doit vérifier ce qu'on fait sur les ancêtres.
        let tabId = me.id.split("@");
        switch (StatusOfSameLevelElement(me.id)){
            case 0 : //Rien
                CheckUncheckAll(tabId[0],false);
                console.log(tabId[0] + " : Rien");                
                break;
            case 1 : //Tout                 
                CheckUncheckAll(tabId[0],true);
                console.log(tabId[0] + " : Tout");                
                break;
            case 2 : //Partiel
                CheckPartially(tabId[0]);
                console.log(tabId[0] + " : Partiel");
                break;
        }
    }
}
/***************************************************************************************************************
 * AUTEUR       : Alexandre Rangé
 * DATE         : 09/11/2022
 * DESCRIPTION  : Coche ou décoche un élément
  ***************************************************************************************************************/
function CheckUncheckAll(id, isChecked){
    let idInput = "input[id$='" + id + "']";
    
    //On coche/décoche l'élément courant
    $(idInput).prop({
        indeterminate: false,
        checked: isChecked
    });

    
        let fatherId = "";
        let fatherIdFull = ""
        let breakLoop = false;
        let isTopNode = false;
        let fatherElement = null;
        let status = 0;
        if($(idInput)[0].id.indexOf("@") >= 0)
            fatherId = $(idInput)[0].id.split("@")[0];
        else //Si on est sur le noeud principal on indique qu'on sort de la boucle après le traitement.
            fatherId = $(idInput)[0].id;

        fatherIdFull = $(idInput)[0].id;

        //On boucle pour vérifier chaque noeud père
        while(!breakLoop){
            //On récupère l'ID du père de l'élément courant
            fatherElement = $("input[id$='" + fatherId + "']");
            if(isTopNode) {
                breakLoop = true;
                fatherElement = $("input[id='" + fatherId + "']");
                fatherElement.prop({
                    indeterminate: status == 2,
                    checked: status == 0 ? false : true
                });
            } else {
                status = StatusOfSameLevelElement(fatherIdFull);
                switch (status){ //On regarde si d'autre élément du même niveau sont cochée
                    case 0 : //Rien - On décoche
                        fatherElement.prop({
                            indeterminate: false,
                            checked: false
                        });
                        break;
                    case 1 : //Tout - On coche
                        fatherElement.prop({
                            indeterminate: false,
                            checked: true
                        });
                        break;
                    case 2 : //Partiel - On coche partiellement
                        fatherElement.prop({
                            indeterminate: true,
                            checked: true
                        });
                        break;
                }
            }
            //On récupère l'ID du père de l'élément courant
            if(fatherElement[0].id.indexOf("@") >= 0)
                fatherId = fatherElement[0].id.split("@")[0];
            else { //Si on est sur le noeud principal on indique qu'on sort de la boucle après le traitement.
                fatherId = fatherElement[0].id;
                isTopNode = true;
            }
            fatherIdFull = fatherElement[0].id;
        }        
    
}
/***************************************************************************************************************
 * AUTEUR       : Alexandre Rangé
 * DATE         : 09/11/2022
 * DESCRIPTION  : Indique si l'un des descandant de l'ID est coché
  ***************************************************************************************************************/
function HasOverElementChecked(id) {
    let idInput = "input[id^='" + id + "']";
    let subChecked = false;
    $(idInput).each(function () { //On parcours toutes les checkbox commencant par le même ID que le noeud courant afin de les cocher/décocher
        if($(this).is(":checked") || $(this).is(":indeterminate")) {//Si ce n'est pas l'élément déclencheur et qu'il est cochée
            subChecked = true;
            return false;
        }
        if($(this)[0].id.indexOf("@") > 0){ //Si c'est un noeud on va regarder ses descendants
            let tabId = $(this)[0].id.split("@");
            HasSubElementChecked(tabId[1]);
        }
    });


    return subChecked;
}

/***************************************************************************************************************
 * AUTEUR       : Alexandre Rangé
 * DATE         : 09/11/2022
 * DESCRIPTION  : Coche partiellement un élément
 ***************************************************************************************************************/
function CheckPartially(id){
    let idInput = "input[id$='" + id + "']";
    $(idInput).prop({
        indeterminate: true,
        checked: true
    });
    let tabId = $(idInput)[0].id.split("@");
    if($(idInput)[0].id.indexOf("@") > 0) //si il y a un @ dans l'Id c'est que le noeud à un père on va donc aussi le cocher partiellement
        CheckPartially(tabId[0]);
}

/***************************************************************************************************************
 * AUTEUR       : Alexandre Rangé
 * DATE         : 09/11/2022
 * DESCRIPTION  : Indique si les éléments ayant le même père sont tous coché, non cochés ou les deux
 * RETOUR       : 0 : Aucun autre élément n'est coché
 *                1 : Tout les autres éléments sont cochés
 *                2 : Il y a d'autres éléments cochés mais pas tout
 ***************************************************************************************************************/
function StatusOfSameLevelElement(currentItemId){
    let father = currentItemId.substring(0, currentItemId.indexOf("@"));
    if(currentItemId.indexOf("@") < 0)
        return 3;
    let idInput = "input[id^='" + father + "@']";
    let nbSibling = $(idInput).length;
    let nbChecked = 0;
    let nbPartiallyChecked = 0;
    let ret = 0;
    $(idInput).each(function () { //On parcours toutes les checkbox commencant par le même ID que le noeud courant afin de les cocher/décocher
        if($(this).is(":checked")) //Si ce n'est pas l'élément déclencheur et qu'il est cochée
            nbChecked++;
        if($(this).is(":indeterminate")) //Si ce n'est pas l'élément déclencheur et qu'il est cochée
            nbPartiallyChecked++;

    }); 

    if(nbChecked == 0 && nbPartiallyChecked == 0) //Aucun élément n'est coché
        ret = 0;
    else if (nbChecked == nbSibling && nbPartiallyChecked == 0) //Tout les éléments sont cochés
        ret = 1;
    else if ((nbPartiallyChecked > 0) || (nbChecked > 0 && nbChecked < nbSibling)) //Tout les éléments sont partiellement cochés
        ret = 2;

    return ret;
}
/***************************************************************************************************************
 * AUTEUR       : Alexandre Rangé
 * DATE         : 09/11/2022
 * DESCRIPTION  : Coche ou décoche le titre
 ***************************************************************************************************************/
function CheckUncheckTitle(isChecked){
    $("input.checkAll").prop({
        indeterminate: false,
        checked: isChecked
    });
}

/***************************************************************************************************************
 * AUTEUR       : Alexandre Rangé
 * DATE         : 09/11/2022
 * DESCRIPTION  : Charge la liste de Dce
 ***************************************************************************************************************/
function loadJson(){
    var showData = $('#ListeDce');
    //Version .NET
    /*
    let items = [];
    items.push( "<li id='titreDce'><div class=\"boxTitle\"><div class=\"boxChkLibCaret\"><div class=\"chkDce\" title=\"DCE du 26/10/2022\"><input class=\"dceCheckTitre checkAll\" type=\"checkbox\" id=\"chkAllFiles\" /></div><div class=\"libDce\">DCE du 26/10/2022</div></div></li>" );

    $.each(JSON.parse(_sourceJson), function (i, item) {
        
        loadNode(items, item, !(items.length > 0),"", item.UniqueId);
        items.push("</ul></li>")
    });

    if (items.length) {
        showData.append(items.join(""));
    }
    addEvent();
    */
    //Version de test
    
    $.getJSON("Json/tree.json", function (data) {
        let items = [];
        items.push( "<li id='titreDce'><div class=\"boxTitle\"><div class=\"boxChkLibCaret\"><div class=\"chkDce\" title=\"DCE du 26/10/2022\"><input class=\"dceCheckTitre checkAll\" type=\"checkbox\" id=\"chkAllFiles\" /></div><div class=\"libDce\">DCE du 26/10/2022</div></div></li>" );
        data.items.map(function (item) {
            loadNode(items, item, !(items.length > 0),"", item.UniqueId);
            });
        showData.empty();

        if (items.length) {
            showData.append(items.join(""));
        }
        addEvent();
    });
    
}
/***************************************************************************************************************
 * AUTEUR       : Alexandre Rangé
 * DATE         : 09/11/2022
 * DESCRIPTION  : Charge un noeud dans la liste
 ***************************************************************************************************************/
function loadNode(items, item, isFirstNode, tab, uniqueId){
    if(item.HasFileDescendant) {
        if(isFirstNode) {
            items.push("</ul></li><li id=\"" + item.LabelNode + "\"><div class=\"boxNode\"><div class=\"boxChkLibCaret\"><div class=\"chkDce\" title=\"" + item.LabelNode + "\"><input class=\"dceCheckBox isParent\" type=\"checkbox\" id=\"" + uniqueId + "\" /></div><div class=\"libDceCaret\">" + item.LabelNode + "</div><div class=\"caret\"></div></div><ul class=\"nested\">")
        } else {            
            items.push( "<li id=\"" + item.LabelNode + "\"><div class=\"boxNode\"><div class=\"boxChkLibCaret\">" + tab + "<div class=\"chkDce\" title=\"" + item.LabelNode + "\"><input class=\"dceCheckBox isParent\" type=\"checkbox\" id=\"" + uniqueId + "\" /></div><div class=\"libDceCaret\">" + item.LabelNode + "</div><div class=\"caret\"></div></div><ul class=\"nested\">" );
            tab += "<span class=\"indentListNode\"></span>"
        }
        //Il y a des descendant donc on donc on les parcours.
        item.Children.map(function (itemSub) {
            let subUniqueId = item.UniqueId +'@'+ itemSub.UniqueId;
            if(itemSub.HasFileDescendant){ //Si le sous noeud est un noeud on rappel la fonction de chargement de noeud
                loadNode(items, itemSub, false, tab, subUniqueId);
            } else { //Sinon on charge la feuille.
                loadLeaf(items, itemSub, tab, subUniqueId);
            }
        });
        if(item.Children.length > 0) //Si on a ajouté des enfants au noeud courant on ferme le noeud enfant
            items.push("</ul>");
    } else {
        loadLeaf(items, item, "", item.UniqueId);
    }
}
/***************************************************************************************************************
 * AUTEUR       : Alexandre Rangé
 * DATE         : 09/11/2022
 * DESCRIPTION  : Charge une feuille dans la liste
 ***************************************************************************************************************/
function loadLeaf(items, item, tab, uniqueId){
    let changeClass = tab.replaceAll("indentListNode", "indentListLeaf");
    changeClass = changeClass.replace("<span class=\"indentListLeaf\"></span>","")
    items.push( "<li id=\"" + item.LabelNode + "\" title=\"" + item.LabelNode + "\" class=\"libDce\"><div class=\"boxLeaf\"><div class=\"boxChkLibNoCaret\">" + changeClass + "<div class=\"chkDce\" title=\"" + item.LabelNode + "\"><input class=\"dceCheckBox isLeaf\" type=\"checkbox\" id=\"" + uniqueId + "\" /></div><div class=\"libDce\">" + item.LabelNode + "</div></div></div></li>" );
}