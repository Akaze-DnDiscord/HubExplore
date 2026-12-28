cookie_create = function (name,value,days) {
    var expires, date;

    if (days) {
        date = new Date();
        date.setTime(date.getTime()+(days*24*60*60*1000));
        expires = "; expires="+date.toGMTString();
    }
    else expires = "";
    document.cookie = name+"="+value+expires+"; path=/";

expires = date = null;
};

cookie_read = function (name) {
    var nameEQ = name + "=",
    ca = document.cookie.split(';'),
    len = ca.length,
    i, c; 

    for(i = 0; i < len; ++i) {
        c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1); //,c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length); //,c.length);
    }

nameEQ = name = ca = i = c = len = null;
return null;
};

cookie_erase = function (name){
    cookie_create(name,"",-1);
name = null;
};


function createCookie(){
    cookie_create("cookie1", "valueCookie1", 1);
    document.getElementById("lblCreateCookie").innerHTML = "Cookie créé";
    document.getElementById("lblListCookieDomain").innerText = getCookies();
}
function deleteCookie(){
    document.getElementById("lblDeleteCookie").innerHTML = "Cookie supprimé";
}