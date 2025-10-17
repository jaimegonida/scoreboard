let scoreHome = 0
let scoreGuest = 0
let homeObj = document.getElementById("scorehome")
let guestObj = document.getElementById("scoreguest")


function plus1(team) {
    if (team == "home") {
        scoreHome += 1
        homeObj.textContent = scoreHome
    } else {
        scoreGuest += 1
        guestObj.textContent = scoreGuest
    }
}

function plus2(team) {
    if (team == "home") {
        scoreHome += 2
        homeObj.innerText = scoreHome
    } else {
        scoreGuest += 2
        guestObj.textContent = scoreGuest
    }
}

function plus3(team) {
    if (team == "home") {
        scoreHome += 3
        homeObj.textContent = scoreHome
    } else {
        scoreGuest += 3
        guestObj.textContent = scoreGuest
    }
}