let cart = JSON.parse(localStorage.getItem("cart")) || [];
        const container = document.getElementById("order2");

        function cartFood() {
            order_foods = [];
            container.innerHTML = "";
            let sum = 0;

            for (let i = 0; i < cart.length; i++) {
                let item = cart[i];

                if (!item.count) item.count = 1;

                let price = parseFloat(item.price.replace("."));
                sum += price * item.count;

                container.innerHTML += `
                <div class="cart_item">
                    <img src="${item.img_food}">
                    <div class="foods_text">
                        <h2>${item.name_food}</h2>

                        <div class="controls">
                            <button onclick="minus(${i})">-</button>
                            <span>${item.count}</span>
                            <button onclick="plus(${i})">+</button>
                        </div>

                        <span class="span_price">${price * item.count + " ₴"}</span>
                    </div>
                </div>
                `;



        order_foods.push(`${item.name_food}`, `${item.count}`);

            }



            container.innerHTML += `
                <h2>Загальна сума: ${sum.toFixed(2)}</h2>
            `;

            localStorage.setItem("cart", JSON.stringify(cart));
        }

        function plus(index) {
            cart[index].count++;
            cartFood();
        }

        function minus(index) {
            cart[index].count--;

            if (cart[index].count <= 0) {
                cart.splice(index, 1);
            }

            cartFood();
        }

        cartFood();