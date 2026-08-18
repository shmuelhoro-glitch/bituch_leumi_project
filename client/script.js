const contactBtn = document.querySelector('.contactBtn')
const backToLogPage = document.querySelector('#backToLogPage')
const wrote = document.querySelector('#wrote')
const complainants = document.querySelector('#complainants')
const treated = document.querySelector('#treated')
const linesInTable = document.querySelector('tbody')
const myForm = document.querySelector('#myForm')
const messageToUser = document.querySelector('#messageToUser')
const resetBtn = document.querySelector('#resetBtn')

contactBtn.addEventListener("click", (e)=>{
    window.location.href = "./contact.html"
})

backToLogPage.addEventListener("click", (e)=>{
    window.location.href = "./logPage.html"
})


function editNumWrote(){
    const num = storage.length
    wrote.innerHTML = num
}
function editNumComplainants(){
    const num = new Set(storage.map(item => item.name)).size
    complainants.innerHTML = num
}
function editNumTreated(){
    const num = storage.filter(item => item.status == "טופל").length
    treated.innerHTML = num
}

function editAllNums(){
    editNumWrote()
    editNumComplainants()
    editNumTreated()
}

function getNewId(){
    if (storage.length == 0) return 1
    const max = Math.max(...storage.map(item => item.id)) + 1
    return max
}



let storage = JSON.parse(localStorage.getItem('data')) ?? [];



function saveStorage(){
localStorage.setItem('data',
    JSON.stringify(storage))
}

async function successMessage(){
    messageToUser.innerHTML = "הטופס נשלח בהצלחה. כעת ניתן לצפות בו ביומן התלונות"
    await setTimeout(()=>{
        messageToUser.innerHTML = ""
    },5000)

}


function loadDataToTable(){
    for (const line of storage){
        const newTr = document.createElement('tr')
        const {id, name, subject, urgency, content, date, status="לא טופל"} = line
        const arr =  [id, name, subject, urgency, content, date, status]
        for (const item of arr.values()){
        const currTd = document.createElement('td')
        currTd.innerHTML = item
        newTr.appendChild(currTd)
        }
    linesInTable.appendChild(newTr)
    }
    return
}



document.addEventListener('DOMContentLoaded', loadDataToTable)
document.addEventListener('DOMContentLoaded', editAllNums)
myForm.addEventListener('submit', (e)=>{
    e.preventDefault()
    const formData = new FormData(myForm)
    const dataObject = Object.fromEntries(formData)
    dataObject.id = getNewId()
    dataObject.date = new Date().toLocaleDateString()
    storage.push(dataObject)
    saveStorage() 
    successMessage()
})