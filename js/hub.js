function pageReady(jQuery) {
    addEvent();
}

function addEvent(){
    $(".tileColor").on("click", function() {
        HideOrShowOtherDivs(this);
      });    
}

function HideOrShowOtherDivs(currCtrl){
    let remove = false;
    $(".tile").each(function( i ) {
        if ( this.id !== currCtrl.id ) {
            if ($(this).hasClass("hide")){
                $(this).removeClass("hide");
                remove = true;                
            } else {
                if(!$(this).hasClass("tileConstruct"))
                  $(this).addClass("hide");
            }          
        } 
      });
      if(remove){
        $('#listUrl').empty();
        //$('#listUrl').append("&nbsp;");
      } else {
        loadJson(currCtrl.id);
      }      
}

function loadJson(fileName){
    var showData = $('#listUrl');

    $.getJSON("js/json/" + fileName + ".json", function (data) {

      var items = data.items.map(function (item) {
        let onclick = " ";
        if(item.clipboard != ""){
          onclick = " onclick='navigator.clipboard.writeText(\"" + item.clipboard + "\");' "
        }

        return "<div class='linkIcone'>" + HTMLIcon(item.icon) + "</div><div class='linkUrl'><a href='" + item.value + "' class='url'" + onclick + "target='_blank'>" + item.key + "</a></div>";
      });

      showData.empty();

      if (items.length) {
        var content = '<li class="linkBox">' + items.join('</li><li class="linkBox">') + '</li>';
        var list = $('<ul />').html(content);
        showData.append(list);
      }
    });

    //showData.text('Loading the JSON file.');
}

function HTMLIcon(icon){
  if(icon === "icomoon icon-Explorev2") {
    return "<i class='icomoon icon-Explorev2'><span class='path1'></span><span class='path2'></i>"
  } else {
    return "<i class='" + icon + "'></i>"
  }
}