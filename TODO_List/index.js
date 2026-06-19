let items=[];

const itemsDiv= document.getElementById("item");
const input= document.getElementById("inputItem");
const storageKey = "Item";

function renderItem(){
    itemsDiv.innerHTML=null;

    for(const [idx,item] of Object.entries(items)){
        
        //Div containing text and button 
        const container = document.createElement("div");
        container.style.marginBottom = "20px";
        
        //Text containt
        const text = document.createElement("p");
        text.textContent=item;
        text.style.display="inline";
        text.style.marginRight = "12px";
        
        // Delete button...
        const button = document.createElement("button");
        button.textContent="Delete";
        button.onclick= () => removeItem(idx);  //wrapper function

        //Adding items...
        container.appendChild(text);
        container.appendChild(button);

        itemsDiv.appendChild(container);
    }
}

function loadItem(){
    const oldItem  = localStorage.getItem(storageKey);
    if(oldItem) items = JSON.parse(oldItem);
    renderItem();
}

function saveItem(){
    const stringItem =JSON.stringify(items);
    localStorage.setItem(storageKey,stringItem);
}

function addItem(){
    const value = input.value.trim();
    if(!value){
        alert("Cannot add empyt value");
        return;
    }
    items.push(value);
    renderItem();
    input.value="";
    saveItem();
}

function removeItem(idx){
    items.splice(idx,1);
    renderItem();
    saveItem();
}

document.addEventListener("DOMContentLoaded", loadItem);