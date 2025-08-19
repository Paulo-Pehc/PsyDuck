let progressbar = document.querySelector(".progress-bar-fill");

if(nivel == "Iniciante"){
    xp_cent = (parseInt(xp)*100)/20;
    progressbar.style.width = xp_cent+"%";
}
else if(nivel == "intermediário"){
    xp_cent = ((parseInt(xp)-20)*100)/30;
    progressbar.style.width = xp_cent+"%";
}
else if(nivel == "Avançado"){
    xp_cent = ((parseInt(xp)-50)*100)/50;
    progressbar.style.width = xp_cent+"%";
}