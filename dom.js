let api = "https://fakestoreapi.com/products";

let count = document.querySelector("#count");

let container = document.querySelector("#container");

let search = document.querySelector("#search");

let btn = document.querySelector("#btn");

let category = document.querySelector("#category");

let price = document.querySelector("#price");

let priceBtn = document.querySelector("#priceBtn");


fetch(api)
    .then((data) => {
        return data.json();
    })
    .then((products) => {


        // Task 1 - Show Product Count

        count.innerText = `Total Products : ${products.length}`;


        // Task 2 - Display Product Names

        products.forEach((c, i, t) => {
            container.innerHTML += `
            <h3>${c.title}</h3>`;
        });


        // Task 3 - Products Below $100

        products.forEach((c, i, t) => {
            if (c.price < 100) {
                container.innerHTML += `<div>
                    <h3>${c.title}</h3>
                    <p>Price : $${c.price}</p>
                </div>`;
            }
        });


        // Task 4 - Display Products Above $100

        products.forEach((c, i, t) => {
            if (c.price > 100) {
                container.innerHTML += ` <div>
            <h3>${c.title}</h3>
            <p>Price : $${c.price}</p>
        </div>`;
            }
        });


        // Task 5 - Show Category

        products.forEach((c, i, t) => {
            container.innerHTML += `<div>
        <h3>${c.title}</h3>
        <p>Category : ${c.category}</p>
        </div>`;
        });


        // Task 6 - Display Rating

        products.forEach((c, i, t) => {
            let card = document.createElement("div");
            let title = document.createElement("h3");
            title.innerText = c.title;

            let rating = document.createElement("p");

            rating.innerText = `Rating : ⭐ ${c.rating.rate}`;

            card.append(title);
            card.append(rating);
            container.append(card);
        });


        // Task 7 - Product Search

        btn.addEventListener("click", () => {
            container.innerHTML = "";

            products.forEach((c, i, t) => {

                if (c.title.toLowerCase().includes(search.value.toLowerCase())) {
                    container.innerHTML += `<h3>${c.title}</h3>`;
                }
            });
        });


        // Task 8 - Electronics Products

        products.forEach((c, i, t) => {
            if (c.category == "electronics") {
                let card = document.createElement("div");

                let title = document.createElement("h3");
                title.innerText = c.title;

                let category = document.createElement("p");

                category.innerText = `Category : ${c.category}`;

                card.append(title);
                card.append(category);
                container.append(card);
            }
        });


        // Task 9 - Men's Clothing Products

        products.forEach((c, i, t) => {

            if (c.category == "men's clothing") {
                let card = document.createElement("div");
                let title = document.createElement("h3");
                title.innerText = c.title;

                let category = document.createElement("p");
                category.innerText = `Category : ${c.category}`;
                card.append(title);

                card.append(category);

                container.append(card);
            }
        });


        // Task 10 - Women's Clothing Products

        products.forEach((c, i, t) => {

            if (c.category == "women's clothing") {

                let card = document.createElement("div");
                let title = document.createElement("h3");

                title.innerText = c.title;

                let category = document.createElement("p");

                category.innerText = `Category : ${c.category}`;

                card.append(title);
                card.append(category);
                container.append(card);
            }
        });


        // Task 11 - Jewelery Products

        products.forEach((c, i, t) => {

            if (c.category == "jewelery") {
                let card = document.createElement("div");

                let title = document.createElement("h3");

                title.innerText = c.title;

                let category = document.createElement("p");

                category.innerText = `Category : ${c.category}`;

                card.append(title);

                card.append(category);

                container.append(card);
            }
        });


        // Task 12 - Show First 5 Products

        let firstFive = products.slice(0, 5);

        firstFive.forEach((c, i, t) => {
            let card = document.createElement("div");
            let title = document.createElement("h3");

            title.innerText = c.title;
            card.append(title);
            container.append(card);
        });


        // Task 13 - Show Last 5 Products

        let lastFive = products.slice(-5);

        lastFive.forEach((c, i, t) => {
            let card = document.createElement("div");
            let title = document.createElement("h3");

            title.innerText = c.title;
            card.append(title);
            container.append(card);
        });

        // Task 14 - Add Serial Number

        products.forEach((c, i, t) => {

            let card = document.createElement("div");

            let number = document.createElement("h3")
            number.innerText = `Product ${i + 1}`;

            let title = document.createElement("p");

            title.innerText = c.title;

            card.append(number);

            card.append(title);

            container.append(card);
        });


        // Task 15 - Long Description

        products.forEach((c, i, t) => {

            let card = document.createElement("div");
            let title = document.createElement("h3");

            title.innerText = c.title;

            let description = document.createElement("p");

            if (c.description.length > 100) {
                description.innerText = c.description.slice(0, 100) + " Read More...";
            }

            else {
                description.innerText = c.description;
            }
            card.append(title);
            card.append(description);
            container.append(card);
        });


        // Task 16 - Highest Rated Product

        let highest = products[0];

        products.forEach((c, i, t) => {

            if (c.rating.rate > highest.rating.rate) {
                highest = c;
            }
        });

        let card = document.createElement("div");
        let title = document.createElement("h3");

        title.innerText = highest.title;

        let rating = document.createElement("p");

        rating.innerText = `Rating : ⭐ ${highest.rating.rate}`;

        card.append(title);
        card.append(rating);
        container.append(card);


        // Task 17 - Cheapest Product

        let cheapest = products[0];

        products.forEach((c, i, t) => {
            if (c.price < cheapest.price) {
                cheapest = c;
            }
        });

        let cheapCard = document.createElement("div");
        let cheapTitle = document.createElement("h3");

        cheapTitle.innerText = cheapest.title;

        let cheapPrice = document.createElement("p");

        cheapPrice.innerText = `Price : $${cheapest.price}`;

        cheapCard.append(cheapTitle);
        cheapCard.append(cheapPrice);
        container.append(cheapCard);


        // Task 18 - Costliest Product

        let costliest = products[0];

        products.forEach((c, i, t) => {

            if (c.price > costliest.price) {
                costliest = c;
            }
        });
        let costlyCard = document.createElement("div");
        let costlyTitle = document.createElement("h3");

        costlyTitle.innerText = costliest.title;

        let costlyPrice = document.createElement("p");

        costlyPrice.innerText = `Price : $${costliest.price}`;

        costlyCard.append(costlyTitle);
        costlyCard.append(costlyPrice);
        container.append(costlyCard);


        // task 20 - Company Level Mini Project

        function display(productData) {
            container.innerHTML = "";
            count.innerText = `Total Products : ${productData.length}`;
            productData.forEach((c, i, t) => {

                let card = document.createElement("div");

                let image = document.createElement("img");

                image.setAttribute("src", c.image);

                image.style.width = "100px";

                let title = document.createElement("h3");

                title.innerText = c.title;

                let price = document.createElement("p");

                price.innerText = `Price : $${c.price}`;

                let rating = document.createElement("p");

                rating.innerText = `Rating : ⭐ ${c.rating.rate}`;

                let button = document.createElement("button");

                button.innerText = "Buy Now";

                card.append(image);
                card.append(title);
                card.append(price);
                card.append(rating);
                card.append(button);
                container.append(card);
            });
        }
        display(products);

        // Search Product
        btn.addEventListener("click", () => {

            let result = [];
            products.forEach((c, i, t) => {

                if (c.title.toLowerCase().includes(search.value.toLowerCase())) {

                    result.push(c);
                }
            });
            display(result);
        });


        // Filter Category
        category.addEventListener("change", () => {
            let result = [];
            products.forEach((c, i, t) => {
                if (category.value == "all") {
                    result.push(c);
                }
                else if (c.category == category.value) {
                    result.push(c);
                }
            });
            display(result);
        });


        //Challenge Task (Without Using Advanced Concepts)

        // Search Product by Title
        btn.addEventListener("click", () => {
            container.innerHTML = "";

            let total = 0;

            products.forEach((c, i, t) => {

                if (c.title.toLowerCase().includes(search.value.toLowerCase())) {

                    total++;

                    container.innerHTML +=
                        `<div>
                <h3>${c.title}</h3>
                <p>Price : $${c.price}</p>
                <p>Category : ${c.category}</p>
            </div> `;
                }
            });
            count.innerText = `Total Products : ${total}`;
            if (total == 0) {
                container.innerText = "No Products Found";
            }
        });


        // Filter Products By Category
        category.addEventListener("change", () => {
            container.innerHTML = "";

            let total = 0;

            products.forEach((c, i, t) => {
                if (category.value == "all") {
                    total++;

                    container.innerHTML +=
                        `<div>
                <h3>${c.title}</h3>
                <p>${c.category}</p>
            </div>`;
                }

                else if (c.category == category.value) {
                    total++;

                    container.innerHTML +=
                        `<div>
                <h3>${c.title}</h3>
                <p>${c.category}</p>
            </div> `;
                }
            });
            count.innerText = `Total Products : ${total}`;
            if (total == 0) {
                container.innerText = "No Products Found";
            }
        });


        //Products Below Selected Price
        priceBtn.addEventListener("click", () => {
            container.innerHTML = "";

            let total = 0;

            products.forEach((c, i, t) => {

                if (c.price < price.value) {

                    total++;

                    container.innerHTML += ` <div>
                <h3>${c.title}</h3>
                <p>Price : $${c.price}</p>
            </div>`;
                }
            });
            count.innerText = `Total Products : ${total}`;
            if (total == 0) {
                container.innerText = "No Products Found";
            }
        });
    })

    // Task 19 Error Handling

    .catch((error) => {
        container.innerText = "";
        let errorMessage = document.createElement("h2");

        errorMessage.innerText = "❌ Unable to Load Products";

        let tryAgain = document.createElement("p");

        tryAgain.innerText = "Please try again later.";

        container.append(errorMessage);

        container.append(tryAgain);
    });



