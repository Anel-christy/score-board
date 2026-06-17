let homesc=document.getElementById("home-h1")
let guestsc=document.getElementById("guest-h1")
let counth=0
let countg=0

function g1()
{
    countg+=1
    guestsc.textContent=countg
}
function g2()
{
    countg+=2
    guestsc.textContent=countg
}
function g3()
{
    countg+=3
    guestsc.textContent=countg
}




function h1()
{
    counth+=1
    homesc.textContent=counth
}
function h2()
{
    counth+=2
    homesc.textContent=counth
}
function h3()
{
    counth+=3
    homesc.textContent=counth
}
function reset()
{
    counth=0
    countg=0
    homesc.textContent=counth
    guestsc.textContent=countg
}