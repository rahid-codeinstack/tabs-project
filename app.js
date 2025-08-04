const buttons = document.querySelectorAll(".button")
const boxs = document.querySelectorAll('.content-box')
buttons.forEach((button,index)=>{
     
   
     button.addEventListener("click",(event)=>{
          clearActive()
         event.target.classList.add('active')
         boxs[index].classList.add('active-box')

     })
})

function clearActive(){
     buttons.forEach((button ,index)=> {
          button.classList.remove("active")
         boxs[index].classList.remove("active-box")

     })

}
