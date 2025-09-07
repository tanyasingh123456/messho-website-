
let form = document.getElementById("contact-form");
form.addEventListener("submit",function(e){
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("address").value;
  const mobile = document.getElementById("mobile").value;
  const message = document.getElementById("message").value;
  const FormData = {
    name,
    email,
    mobile,
    message,
  }
  const storedData = JSON.parse(localStorage.getItem("contacts"))||[];
  storedData.push(FormData);
  localStorage.setItem("contacts",JSON.stringify(storedData));
  alert('your data has been submitted')
  let div = document.createElement("div");
  div.style.height = "auto";
  div.style.width = "51rem";
  div.style.color = "black";
  div.style.border = "2px solid black";
  div.style.marginTop = "30px";
  div.style.display = "flex";
  div.style.gap = "40px";
  div.style.fontSize = "20px"
  div.style.color = "#ff69b4";
  div.innerHTML = `
     <strong>${name}</strong> <br> 
    <strong>${email}</strong> <br>
    <strong>${mobile}</strong> <br>
    <strong>${message}</strong> 
    `
    form.appendChild(div);

             

})

