const inputBox= document.getElementById("inputTask");
const listcontainer= document.getElementById("taskList");
function additems(){
    if(inputBox.value === ''){
        alert("You must write somethings!");
    }
    else{
        let li= document.createElement("li");
        li.innerHTML = inputBox.value;
        listcontainer.append(li);
        let span = document.createElement("button");
        span.innerHTML = "Delete";
        li.appendChild(span);
    }
    inputBox.value = " ";
    saveData();
}

listcontainer.addEventListener("click",function(e){
    if(e.target.tagName === "BUTTON"){
        e.target.parentElement.remove();
        saveData();
    }
});

function saveData(){
    localStorage.setItem("data", listcontainer.innerHTML);
}
function showTask(){
    listcontainer.innerHTML = localStorage.getItem("data");
}
showTask();