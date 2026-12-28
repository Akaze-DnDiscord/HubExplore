function pageReadyTokenLoc(jQuery) {
    loadJson();
    addEvent();
}

function addEvent(){
    var timeoutId = 0;
    $(".searchEPCI").on("keyup", function(){
        if (timeoutId >= 0) {
            clearTimeout(timeoutId);
        }
        timeoutId = window.setTimeout(() => {
            filterJson();
        }, 250);
    });
    
    $(".searchEPCI").on("focus", function() {
        $(".dropDownListe").removeClass("dropDownListeHide");
        $(".dropDownListe").addClass("dropDownListeShow");
    }); 
    $(".searchEPCI").on("focusout", function() {
        $(".dropDownListe").removeClass("dropDownListeShow");
        $(".dropDownListe").addClass("dropDownListeHide");
    }); 
}

function loadJson() {
    let showData = $('#listeEpci');

    $.getJSON("js/source.json", function (data) {
        let items = [];
        var i = 0;
        data.items.map(function (item) {
            if (i <= 30) {
                items.push('<li data-attr="' + item.id_unique + '">' + item.lib_zone + '</li>');
            } else {
                return false;
            }
            i++;
        });
        showData.empty();

        if (items.length) {
            showData.append(items.join(""));
        }
    });
}

function filterJson(){
    let showData = $('#listeEpci');
    let filterValue = $("#searchEPCI").val();

    if(filterValue != ""){
        $.getJSON("js/source.json", function (data) {
            var items = [];
    
            data.items.map(function (item) {
                if(item.lib_zone.toLowerCase().indexOf(filterValue.toLowerCase()) >= 0){
                    items.push('<li data-attr="' + item.id_unique + '">' + item.lib_zone + '</li>');
                }
                });
            items.push("</ul></li>")
    
            showData.empty();
    
            if (items.length) {
            showData.append(items.join(""));
            }
            addEvent();
        });   
    } else {
        loadJson();
    }
}
