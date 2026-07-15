
// Contact Management System
let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
let editIndex = -1;


// HTML Elements
const form = document.getElementById("contactForm");
const table = document.getElementById("contactTable");
const search = document.getElementById("search");
const toast = document.getElementById("toast");
const totalContacts = document.getElementById("totalContacts");
const todayAdded = document.getElementById("todayAdded");
const emailCount = document.getElementById("emailCount");
const modal = document.getElementById("editModal");
const closeBtn = document.querySelector(".close");
const updateBtn = document.getElementById("updateBtn");
const themeBtn = document.getElementById("themeBtn");


// Load Contacts
window.onload = function () {
    displayContacts();
    updateStats();
};


// Save Local Storage
function saveContacts(){
    localStorage.setItem("contacts",JSON.stringify(contacts));
}


// Toast
function showToast(message){
    toast.innerHTML = message;
    toast.style.display="block";
    setTimeout(()=>{
        toast.style.display="none";
    },2500);
}

// Add Contact
form.addEventListener("submit",function(e){
    e.preventDefault();
    const name=document.getElementById("name").value.trim();
    const phone=document.getElementById("phone").value.trim();
    const email=document.getElementById("email").value.trim();
    if(name===""||phone===""||email===""){
        alert("Fill all fields");
        return;
    }

    if(!/^[0-9]{10}$/.test(phone)){
        alert("Phone number must contain exactly 10 digits");
        return;
    }

    if(!/\S+@\S+\.\S+/.test(email)){
        alert("Invalid Email");
        return;
    }

    contacts.push({
        name,
        phone,
        email
    });

    saveContacts();
    displayContacts();
    updateStats();
    form.reset();
    showToast("✅ Contact Added Successfully");
});


// Display Contacts
function displayContacts(list=contacts){
    table.innerHTML="";
    if(list.length===0){

        table.innerHTML=`
        <tr>
        <td colspan="4" style="text-align:center;">
        No Contacts Found
        </td>
        </tr>
        `;
        return;
    }

    list.forEach((contact,index)=>{
        table.innerHTML+=`
<tr>
<td>${contact.name}</td>
<td>${contact.phone}</td>
<td>${contact.email}</td>
<td>

<button class="action-btn edit"
onclick="editContact(${index})">
Edit
</button>
<button class="action-btn delete"
onclick="deleteContact(${index})">
Delete

</button>
</td>
</tr>
`;

    });

}


// Delete
function deleteContact(index){
    if(confirm("Delete this Contact?")){
        contacts.splice(index,1);
        saveContacts();
        displayContacts();
        updateStats();
        showToast("🗑 Contact Deleted");
    }
}


// Edit
function editContact(index){
    editIndex=index;
    modal.style.display="flex";
    document.getElementById("editName").value=contacts[index].name;
    document.getElementById("editPhone").value=contacts[index].phone;
    document.getElementById("editEmail").value=contacts[index].email;
}


// Update Contact
updateBtn.onclick=function(){
    const name=document.getElementById("editName").value.trim();
    const phone=document.getElementById("editPhone").value.trim();
    const email=document.getElementById("editEmail").value.trim();
    if(name===""||phone===""||email===""){
        alert("Fill all fields");
        return;
    }

    contacts[editIndex]={
        name,
        phone,
        email
    };

    saveContacts();
    displayContacts();
    updateStats();
    modal.style.display="none";
    showToast("✏ Contact Updated");
};


// Close Modal
closeBtn.onclick=function(){
    modal.style.display="none";
}

window.onclick=function(e){
    if(e.target==modal){
        modal.style.display="none";
    }
}


// Search
search.addEventListener("keyup",function(){
    const value=search.value.toLowerCase();
    const filtered=contacts.filter(contact=>{
        return(
            contact.name.toLowerCase().includes(value)
            ||
            contact.phone.includes(value)
        );
    });

    displayContacts(filtered);
});


// Statistics
function updateStats(){
    totalContacts.innerHTML=contacts.length;
    emailCount.innerHTML=contacts.filter(c=>c.email!="").length;
    todayAdded.innerHTML=contacts.length;
}


// Theme
let dark=true;
themeBtn.onclick=function(){

    if(dark){
        document.body.style.background="#f5f5f5";
        document.body.style.color="black";
        dark=false;
    }

    else{
        location.reload();
    }
}