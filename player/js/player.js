var meuvideo = document.getElementById("playerCustomizado")

function playPause() {
    if(meuvideo.paused){
        meuvideo.play();
    }else{
        meuvideo.pause()
    }
}