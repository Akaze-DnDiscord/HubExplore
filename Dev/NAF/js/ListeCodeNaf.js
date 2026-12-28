function pageReady(jQuery) {
    loadJson();    
}

function addEvent(){
    $(".caret").on("click", function() {
        this.parentElement.querySelector(".nested").classList.toggle("active");
        this.classList.toggle("caret-down");
      }); 
    var timeoutId = 0;
    $("#filtre").on("keyup", function(){
        if (timeoutId >= 0) {
            clearTimeout(timeoutId);
        }
        timeoutId = window.setTimeout(() => {
            filterJson();
        }, 250);
    });
    $("#checkAll").on("click", CheckAll); 
    $("#labelCheckAll").on("click", CheckAll); 
}

function loadJson(){
    var showData = $('#ListeCodeNaf');

    $.getJSON("js/source.json", function (data) {
        let items = [];

        data.items.map(function (item) {
            if(items.length > 0 && item.isParent == "true"){
                items.push("</ul></li><li id='" + item.code_naf + "'><span class=\"caret\"></span><span class=\"libNaf\" title=\"" + item.lib_naf + "\"><input class=\"nafCheckBox\" type=\"checkbox\" id=\"chk" + item.code_naf + "\" />" + item.lib_naf+ "</span><ul class=\"nested\">")
            }            
            else if(item.isParent == "true"){
                items.push( "<li id='" + item.code_naf + "'><span class=\"caret\"></span><span class=\"libNaf\" title=\"" + item.lib_naf + "\"><input class=\"nafCheckBox\" type=\"checkbox\" id=\"chk" + item.code_naf + "\" />" + item.lib_naf + "</span><ul class=\"nested\">" );
            }
            else{
                items.push( "<li id='" + item.code_naf + "' title=\"" + item.lib_naf + "\" class=\"libNaf\"><input class=\"nafCheckBox\" type=\"checkbox\" id=\"chk" + item.code_naf + "\" /><span>" + item.lib_naf + "</span></li>" );
            }
          });
        items.push("</ul></li>")
      //"code_naf": "01","lib_naf": "01 - Culture et production animale, chasse et services annexes"

      showData.empty();

      if (items.length) {
        showData.append(items.join(""));
      }
      addEvent();
    });    
}

function filterJson(){
    let showData = $('#ListeCodeNaf');
    let filterValue = $("#filtre").val();

    if(filterValue != "" && filterValue != "Filtre la liste par mot-clé" ){
        $.getJSON("js/source.json", function (data) {
            var items = [];
    
            data.items.map(function (item) {
                if(item.lib_naf.toLowerCase().indexOf(filterValue.toLowerCase()) >= 0){
                    items.push( "<li id='" + item.code_naf + "' class=\"libNaf\" title=\"" + item.lib_naf + "\"><input class=\"nafCheckBox\" type=\"checkbox\" id=\"chk" + item.code_naf + "\" /><span>" + item.lib_naf + "</span></li>" );
                }
                });
            items.push("</ul></li>")
            //"code_naf": "01","lib_naf": "01 - Culture et production animale, chasse et services annexes"
    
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

function CheckAll(){
    let isChecked = $("#checkAll").is(":checked");
    $( "input.nafCheckBox" ).each(function () {
        $( this ).prop('checked', isChecked);
      });
}