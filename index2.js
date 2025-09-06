document.querySelector("#form").addEventListener("submit", myfunction);

var todoList = JSON.parse(localStorage.getItem("todo5"))||[]

function myfunction(event){
    event.preventDefault();
    var name = document.querySelector("#name").value
    var quantity = document.querySelector("#qty").value;
    var profile = document.querySelector("#url").value;

    var todoObj = {
    itemName:name,
    itemQuantity:quantity,
    itemProfile:profile
    };

    todoList.push(todoObj)
    localStorage.setItem("todo5", JSON.stringify(todoList));
    loadTodos();
}
console.log(todoList);

function loadTodos(){
    document.querySelector("tbody").innerHTML="";

    todoList.forEach((todo,index)=>{
        var tr = document.createElement("tr");
        var td1 = document.createElement("td");
        td1.innerText=todo.itemName;
        var td2 = document.createElement("tr");
        td2.innerText=todo.itemQuantity;
        var td3 = document.createElement("td");
        var img = document.createElement("img");
        img.src=todo.itemProfile;
        td3.append(img);
        img.style.width="100px";
        img.style.height="100px";



        tr.append(td1,td2,td3);
        document.querySelector("tbody").append(tr);

    })
}
loadTodos();z