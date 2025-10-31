
let display=document.getElementById("display")

let historylist=document.getElementById("historyList")
function appendvalu(val){
    display.value +=val
}
function cleardisplay(){
    display.value="";
}


function deleteche(){
    display.value=display.value.slice(0,-1)
}
function calculate(){
    try{
        let result=eval(display.value);
        addtohistory(display.value+"="+result)
        display.value=result
    } catch{
        display.value="error"
    }
}
function addtohistory(entry){
    let history=JSON.parse(localStorage.getItem("calhistory"))||[]
    history.unshift(entry)
    localStorage.setItem("calhistory",JSON.stringify(history))
    renderhistory()
}
function renderhistory(){
    historylist.innerHTML="";
    let history=JSON.parse(localStorage.getItem("calhistory"))||[]
    history.forEach(item=>{
        let li=document.createElement("li")
        li.textContent=item;
        historylist.appendChild(li)

    })
}
renderhistory()