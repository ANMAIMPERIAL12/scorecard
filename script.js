let homespan = 0
let guestspan = 0
span1El = document.getElementById("homespan-el")
span2El = document.getElementById("guestspan-el")
span1El.textContent = homespan
span2El.textContent = guestspan

function add(team,points){
    if(team=='home'){
        homespan += points
        span1El.textContent = homespan
    }
    else if(team == 'guest'){
        guestspan += points
        span2El.textContent = guestspan
    }
}

