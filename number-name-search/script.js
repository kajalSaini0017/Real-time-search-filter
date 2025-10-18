let search=document.querySelector("#search");
let div=document.querySelector(".contact-list");
let users=[
    {name:"kajal Saini",phoneNo:98977968788},
    {name:"Palak",phoneNo:911277968790,},
    {name:"Aditi sharma", phoneNo:90009778788},
    {name:"Rohit mehra", phoneNo:98987654688},
    {name:"Sorav mehta", phoneNo:9123859988},
    {name:"Aditi mehra", phoneNo:135686597865,},
    {name:"ankita yadav",phoneNo:765697754689},
]


function displayContact(list){
    div.innerHTML="";
    list.forEach((user)=>{
        let box=document.createElement("div");
        box.classList.add("contact");

        let h3=document.createElement("h3")
        h3.textContent=user.name;

        let p=document.createElement("p");
        p.textContent=user.phoneNo;

        div.append(box);
        box.append(h3,p)
    })
}

displayContact(users);


search.addEventListener("input",() => {
    const value=search.value.toLowerCase();
    const filtered =  users.filter(c  => c.name.toLowerCase().includes(value) || c.phoneNo.toString().includes(value))
    displayContact(filtered);
        

});