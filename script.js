let btn = document.querySelector("button");

let ListContainer = document.querySelector("#list-container");
let inputvalue = document.querySelector("input");

// console.log(inputvalue.value);

function savedata(){
    localStorage.setItem("data",ListContainer.innerHTML);
    localStorage.key('data');
}




btn.addEventListener("click", () => {
    if (inputvalue.value === '') {
        alert("Invalid Input! Give the Valid Input!");
    }
    else {
        let divli = document.createElement("div");
        divli.className = "divli";

        let newli = document.createElement("li");
        newli.innerText = inputvalue.value;
        let cross = document.createElement("span");
        cross.innerHTML = '\u00d7';

        divli.append(newli);
        divli.append(cross);

        ListContainer.append(divli);
    }

    inputvalue.value = "";
    savedata();

})

ListContainer.addEventListener("click",function(e){
    if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove();
        savedata();
    }
    else{
        savedata();
        console.log("Do nothing");
        }
})


function showdata(){
    ListContainer.innerHTML = localStorage.getItem('data');
}

showdata();
