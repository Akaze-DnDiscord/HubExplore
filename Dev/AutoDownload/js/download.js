function pageReady(jQuery) {
    addEvent();    
}


/***************************************************************************************************************
 * AUTEUR       : Alexandre Rangé
 * DATE         : 09/11/2022
 * DESCRIPTION  : Gestion des évènements sur le contrôles
 ***************************************************************************************************************/
 function addEvent(){
    //#region Evenements liés au collapse de la liste
    $("li.auto-download a").on("click", function() {
        let url = $(this)[0].href;
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.target = "_blank";
        // the filename you want
        //a.download = 'test.pdf';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        a.remove();
    }); 

    $("#downloadAll").on("click", function() {   
        let allLink = $("li.auto-download a");
        allLink.each(function () { 
            $(this).click();
        });
    }); 
    //#endregion
}
