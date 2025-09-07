function showImage(img){
        const popup = document.getElementById("popup");
        const popupImg = document.getElementById("popupImg");
        popupImg.src = img.src;
        popup.style.display = "flex";
    }
    function closePopup(){
        document.getElementById("popup").style.display = "none";
    }
    window.onload =function(){
        const allImages = document.querySelectorAll(".multiple");
        allImages.forEach(img =>{
            img.addEventListener("click",function(){
                showImage(this);
            });
        });
    };
    document.getElementById("search").addEventListener("keypress", function(e){
        if(e.key === "Enter"){
            e.preventDefault();
            const input = e.target.value.toLowerCase().trim();
            if(input.includes("s")){
                window.location.href = "saree.html";
            }else if(input.includes("k")){
                window.location.href ="kids.html";
            }else{
                alert(`result not found ${input}`);
            }
        }
    });

//event delegation 
const brandContainer  = document.querySelector(".brand-container");
brandContainer.addEventListener("click",(e)=>{
    const Element = e.target;
    if(Element.tagName === "IMG"){
        if(Element.id === "Original"){
            window.location.href="makeup.html";
        }else if(Element.id === "Original1"){
            window.location.href = "electric.html";
        }else if(Element.id === "Original2"){
            window.location.href = "shoes.html";
        }else if(Element.id === "Original3"){
            window.location.href = "phone.html";
        }else if(Element.id === "Original4"){
            window.location.href = "perfume.html";
        }
    }
})