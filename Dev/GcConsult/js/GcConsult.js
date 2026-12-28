$(document).ready(PageReady);

function PageReady() {
    
    setTimeout(function(){
        let popin = $(".popup-consulted");
        popin[0].className = "popup-consulted display-consulted";
    },  1000)

    setTimeout(function(){
        let popin = $(".popup-consulted");
        popin[0].className = "popup-consulted hide-consulted";
    },  10000)
}