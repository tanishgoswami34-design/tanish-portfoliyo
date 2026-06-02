console.log("script running...")
document.querySelector('.cross').style.display = 'none';
document.querySelector('.hamburger').addEventListener("click", ()=>{
    document.querySelector('.sidebar').classList.toggle('sidebarGo')
   if(document.querySelector('.sidebar').classList.contains('sidebarGo')){
    document.querySelector('.hum').style.display = 'inline'
    document.querySelector('.cross').style.display = 'none'
   }
   else {
      document.querySelector('.hum').style.display = 'none'
      setTimeout(() => {
    document.querySelector('.cross').style.display = 'inline'
   }, 300);
}
})

const cards = document.querySelectorAll(".service-box");

cards.forEach(card => {
    card.addEventListener("click", () => {
        card.style.background = "#0077ff";
        card.style.color = "#fff";
    });
});
