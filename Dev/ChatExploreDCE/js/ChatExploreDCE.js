function pageReady(jQuery) {
    addEvent();
}

function addEvent(){
    $(".extender").on("click", function() {
        let menu = document.getElementById("old-conv");
        menu.classList.toggle('expanded');
        menu.classList.toggle('collapsed');
    }); 

    $(".chat-crcm-conversation-send").on("click", function() {
        let conv = document.getElementsByClassName("conv-collapsed");
        if(conv.length > 0){
            conv[0].classList.toggle('conv-expanded');
            conv[0].classList.toggle('conv-collapsed');
        }
    }); 

    $(".chat-crcm-back").on("click", function() {
        console.log("Retour au CRCM");
    }); 
}