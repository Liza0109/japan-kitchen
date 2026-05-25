emailjs.init("GCvtQ1A-LUBBi7fsd");

const foods = [
    {
        name_food:"Рамен Том Ям",
        title_food:"Лосось слабосолений, сир Філадельфія, огірок, авакадо",
        price:"239,00₴",
        img_food:".//img/ramen.png",
        calories:"436 кал. 300г.",
        text:"Говяжий бульон, том ям паста, тигровая креветка, куриное филе, лапша,  яйцо, рыбный соус, кокосовое молоко, зеленый лук, кинза, нори, кунжут."
    },
   {
        name_food:"Рамен Pork",
        title_food:"Свинина, локшина, бульон, кукурудза, салат Кім Чі, гострий соус (Гостренький)",
        price:"199,00₴",
        img_food:".//img/ramen-pork.png",
        calories:"1167 кал. 800г",
        text:"свиняче плече або живіт, курячий/свинячий бульйон, соєвий соус/місо (таре), імбир, часник, мірин та локшина рамен"
    },
       {
        name_food:"Рол Філадельфія з лососем",
        title_food:"Лосось слабосолений, сир Філадельфія, огірок, авакадо",
        price:"299,00₴",
        img_food:".//img/philadelphia-roll-salmon.png",
        calories:"510кал. 300г",
        text:"рис, крем-сир, лосось, авокадо, норі"
    },
       {
        name_food:"Курячі нагетси",
        title_food:"Курине філе у клярі, гостра паста (Гостренькі)",
        price:"179,00₴",
        img_food:".//img/chicken-nuggets.png",
        calories:"420кал. 190г",
        text:"куряче філе, базилік або петрушка, борошно, яйця, панірувальні сухарі ,сіль, чорний перець мелений, рослинне масло"
    },
       {
        name_food:"Бао Chiken light",
        title_food:"Парова булочка, куряче філе в паніровці, болгарський перець, салат Айсберг",
        price:"199,00₴",
        img_food:".//img/chicken-light-bao.png",
        calories:"425кал. 200г",
        text:"куряче філе/фарш, соєвий соус, свіжий імбир, часник, зелена цибуля, олія (кунжутна або рослинна) та свіжі овочі (огірок, перець)"
    },
       {
        name_food:"Моті з вишнею",
        title_food:"Рисове тісто, вершкова начинка з вишнею",
        price:"199,00₴",
        img_food:".//img/mochi-cherry.png",
        calories:"105кал. 50г",
        text:"клейке рисове борошно, вода, цукрова пудра, трохи олії та червоний харчовий барвник. Начинка зазвичай складається з крем-сиру з цукром, вишневого конфі або свіжих ягід"
    }
];

const menu = document.getElementsByClassName("block_menu")[0]

for(let i = 0; i <= foods.length; i++){
    menu.innerHTML += `
        <div class="card">
        <img src="${foods[i].img_food}">
        <h2 onclick="menuFood(${i})">${foods[i].name_food}</h2>
        <p>${foods[i].title_food}</p>
        <span>${foods[i].price}</span>
        </div>
    `;
}

function menuFood(index){
    localStorage.setItem("food", JSON.stringify(foods[index]));

    window.open(".//menu.html", "_self")
}


//FORM
function saveUser(event){
    event.preventDefault();

    const userData = {
        name: document.getElementById("name").value,
        number: document.getElementById("number").value,
        email: document.getElementById("email").value,
        adress: document.getElementById("adress").value,
        city: document.getElementById("city").value,
        price: document.getElementById("price").value,
        textarea:  document.getElementById("textarea").value,
    };


const FetchIt = window.FetchIt || (window.FetchIt={})

FetchIt.Message = {
    success(message){
        Swal.fire({
            icon:"success",
            title: message,
            showConfirmButton: true
        
        });
    },
    error(message){
        Swal.fire({
            icon:"error",
            title: message,
            showConfirmButton: true
        });
    
    },
    
}
if (!userData.name || !userData.number || !userData.email){
    FetchIt.Message.error("Заповніть обов'язкові поля!")
    return;
}

localStorage.setItem("user", JSON.stringify(userData))

FetchIt.Message.success("Дані успішно збережено!");


const block = document.getElementById("order2");
const result = block.textContent;
document.getElementById("message_html").value = result;
const form = document.getElementById("form");


emailjs.sendForm("service_2eggkod","template_lemr6gt", form)



}






//ORDER
function order(){
    window.open(".//form.html")
}

function order2(){
    window.open(".//order.html")
}


function sent(event){
    event.preventDefault();

    emailjs.sendForm("service_2eggkod","template_lemr6gt", form2)

    form2.reset();
    
}

