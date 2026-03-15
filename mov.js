const btn = document.getElementById('btn')
const cler = document.getElementById('all')
btn.addEventListener('click',(e)=>{     
    cler.innerHTML=`<p>salut <strong>${speudo}</strong> Veut tu etre ma valantine
    <div id="bt"><button id="oui">oui</button> <button id="non">Non</button></div>`
    cler.classList.add('new')
    const oui = document.getElementById('oui')
    console.log(oui)
    const mouve = document.getElementById('non')
    mouve.addEventListener('mouseover', ()=>{
        const Xio = Math.floor(Math.random()* (window.innerWidth - 80));
        const Yio =  Math.floor(Math.random()* (window.innerHeight - 40));
        mouve.style.position ="fixed"
        mouve.style.left = Xio + "px"
        mouve.style.top = Yio + "px"
        oui.style.transform = "scale(1.5)"
    })
})
const form = document.getElementById('form')
form.addEventListener('submit',(e)=>{
    e.preventDefault();
})
let speudo =""
const speudi = document.getElementById('inp')
speudi.addEventListener('input', (e)=>{
speudo = e.target.value
console.log(speudo)
})