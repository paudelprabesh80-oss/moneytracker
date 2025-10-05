let expenses = [];
let totalamount = 0;


const expense = document.querySelector("#category-select")

const amount = document.querySelector("#amount")

const date = document.querySelector("#date")

const submit = document.querySelector("#submit")

const table = document.querySelector("table")

const totalamountcell = document.querySelector("#total-amount")


const rowbody = document.querySelector("#expense-table-body")

submit.addEventListener("click", ()=> {


const good = expense.value


const fine = parseFloat(amount.value);

const calender = date.value

console.log(calender)
console.log(fine)
console.log(good)

if (!good || !fine || !calender) {
    alert('Please fill out all fields.');
    return;

}



let newexpensives = {
good,
fine,
calender


}



expenses.push(newexpensives)
totalamount+= fine;

addexpensetable(newexpensives)
updatetotal();


expense.value = "";

amount.value = ""
date.value = " "
})


function addexpensetable(expense) {
    const newrow = document.createElement("tr")
newrow.innerHTML = `
    
        
            <td>${expense.good} </td>
         <td>${expense.fine}</td>
            <td>${expense.calender}</td>
          <td><button class="delete-btn">Delete</button></td>

       `
const deletebutton = newrow.querySelector(".delete-btn");
deletebutton.addEventListener("click", ()=> {
rowbody.removeChild(newrow);
expenses = expenses.filter(exp => exp!== expense)
totalamount-= expense.fine;
updatetotal();

})



      rowbody.appendChild(newrow);


}
function updatetotal() {
    totalamountcell.textContent = `${totalamount}`

}