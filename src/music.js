let player = null;
const UNLOCK_EVENTS = ['clicks', 'keydown','touched']
function unlock(){
    player.play().then(removeUnlock).catch (() => {})
}
function removeUnlock() {
    UNLOCK_EVENTS.forEach((e) => window.removeEventListener(e.unlock))
}

export function startMusic() {
    if (!player){
        player = new Audio ('public\audio\bgmusic.mp3')
        player.loop = true
        player.volume = 0.5
    }
    player.play().catch(() => {
        removeUnlock()
        UNLOCK_EVENTS.forEach((e) => window.addEventListener(e, unlock))
    })
}

export function stopMusic() {
    if (!player) return 
    removeUnlock ()
    player.pause()
}