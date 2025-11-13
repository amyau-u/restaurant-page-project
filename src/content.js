const createContent = function() {

    const body = document.querySelector("body");
    const content = document.createElement("div");
    content.classList.add("content")
    body.appendChild(content);


    const mainContent = document.querySelector(".content");

    //------- SECTION 1 -------

    const section1 = document.createElement("div");
    section1.classList.add("section1");
    const banner = document.createElement("div");
    banner.classList.add("banner");
    const welcome = document.createElement("h2");
    welcome.classList.add("welcome");
    welcome.textContent = "Welcome to Seabreeze Café — Paldea’s Freshest Flavors"

    mainContent.appendChild(section1);
    section1.appendChild(banner);
    banner.appendChild(welcome);

    //------- SECTION 2 -------

    const section2 = document.createElement("div");
    section2.classList.add("section2");
    const story = document.createElement("h3");
    story.textContent = "Our Story";
    const desc1 = document.createElement("p");
    desc1.textContent = "Nestled along the sparkling Paldean coast, Seabreeze Café is the perfect place to relax, recharge, and enjoy the region’s finest tastes.";
    const desc2 = document.createElement("p");
    desc2.textContent = "From hearty sandwiches and power-boosting meals to sweet treats, refreshing drinks, and specialty dishes crafted for trainers and Pokémon alike, we offer something for every appetite.";
    const desc3 = document.createElement("p");
    desc3.textContent = "Step inside, savor the breeze, and explore a full menu of Paldea’s best culinary delights.";

    
    mainContent.appendChild(section2);
    section2.appendChild(story);
    section2.appendChild(desc1);
    section2.appendChild(desc2);
    section2.appendChild(desc3);

    //------- SECTION 3 -------

    const section3 = document.createElement("div");
    section3.classList.add("section3");
    const menu = document.createElement("div");
    menu.classList.add("menu");
    const menuTitle = document.createElement("h3");
    menuTitle.textContent = "Our Menu";

    mainContent.appendChild(section3);
    section3.appendChild(menu);
    menu.appendChild(menuTitle);

    // Create Menu Section Function

    function createMenuSection(menuCategory, categoryTitle, categoryContainer) {
        const sectionContainer = document.createElement("div");
        sectionContainer.classList.add(menuCategory);

        const title = document.createElement("h4");
        title.textContent = categoryTitle;
        sectionContainer.appendChild(title);

        const container = document.createElement("div");
        container.classList.add(categoryContainer);
        sectionContainer.appendChild(container);
        
        return sectionContainer
    }

    // Create Menu Item Function

    function createMenuItem(imageSrc, itemTitle, itemDesc) {
        const itemContainer = document.createElement("div");
        itemContainer.classList.add("item-container");

        const image = document.createElement("img");
        image.src = imageSrc;

        const titleEl = document.createElement("p");
        titleEl.classList.add("item-title");
        titleEl.textContent = itemTitle;

        const desc = document.createElement("p");
        desc.classList.add("item-desc");
        desc.textContent = itemDesc;

        itemContainer.append(image, titleEl, desc);
        return itemContainer;
    }

    //--- Sandwiches ---

    const sandwich = createMenuSection(
        "sandwich",
        "Sandwiches",
        "sandwichFoodContainer"
    );
    menu.appendChild(sandwich);

    const sandwichFoodContainer = sandwich.querySelector(".sandwichFoodContainer");

    sandwichFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/1.png",
            "Zesty Sandwich",
            "The spicy sauce serves as a nice contrast to the sweetness of the vegetables in this sandwich."
        ) 
    );
    sandwichFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/2.png",
            "Jam Sandwich",
            "A sandwich made with only jam and slices of strawberry. The simplicity of this dish is what makes it so appetizing."
        ) 
    );
    sandwichFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/3.png",
            "Tropical Sandwich",
            "The balance of acidity and umami is key. A touch of extra marmalade is the trick to making it special."
        ) 
    );
    sandwichFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/4.png",
            "Marmalade Sandwich",
            "A simple, economical, and tasty sandwich. Toasting it for extra flavor is also good."
        ) 
    );
    sandwichFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/5.png",
            "Avocado Sandwich",
            "The flavor of this sandwich changes depending on the ripeness of the avocado. One never tires of eating this."
        ) 
    );
    sandwichFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/46.png",
            "Five-Alarm Sandwich",
            "A veggie-heavy stuffing and a piquant sauce make this sandwich a very refreshing meal."
        ) 
    );
    sandwichFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/47.png",
            "Peanut Butter Sandwich",
            "The thick sweetness lingers in the mouth—a treat for the taste buds."
        ) 
    );
    sandwichFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/48.png",
            "Potato Salad Sandwich",
            "The potato salad makes this sandwich nicely filling. This is a perfect lunchtime meal."
        ) 
    );
    sandwichFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/49.png",
            "Pickle Sandwich",
            "Pickles are the only filling in this single-minded sandwich. It's an exceedingly simple meal."
        ) 
    );
    sandwichFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/50.png",
            "Egg Sandwich",
            "The key is that the eggs aren't scrambled—rather, they are thinly-sliced boiled eggs."
        ) 
    );

    //--- Sushi ---

    const sushi = createMenuSection(
        "sushi",
        "Sushi",
        "sushiFoodContainer"
    );
    menu.appendChild(sushi);

    const sushiFoodContainer = sushi.querySelector(".sushiFoodContainer");

    sushiFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/16.png",
            "Four-Piece Sushi (Flower Set)",
            "Four pieces of nigiri sushi inspired by beautiful flowers. They're all quite spicy for some reason."
        ) 
    );
    sushiFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/17.png",
            "Four-Piece Sushi (Bird Set)",
            "Four pieces of nigiri sushi inspired by playful birds. They're all quite sweet for some reason."
        ) 
    );
    sushiFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/18.png",
            "Four-Piece Sushi (Wind Set)",
            "Four pieces of nigiri sushi inspired by the blowing wind. They're all quite tart for some reason."
        ) 
    );
    sushiFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/19.png",
            "Four-Piece Sushi (Moon Set)",
            "Four pieces of nigiri sushi inspired by the radiant moon. They're all quite bitter for some reason."
        ) 
    );
    sushiFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/21.png",
            "Exclusive Four-Piece Sushi (Frost Set)",
            "Four pieces of nigiri sushi inspired by crisp frost. This store-exclusive set was carefully selected by the chef."
        ) 
    );
    sushiFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/22.png",
            "Exclusive Four-Piece Sushi (Graupel Set)",
            "Four pieces of nigiri sushi inspired by soft graupel. This store-exclusive set was made with all the skills of the chef."
        ) 
    );
    sushiFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/23.png",
            "Exclusive Four-Piece Sushi (Hail Set)",
            "Four pieces of nigiri sushi inspired by stinging hail. This store-exclusive set is highly recommended by the chef."
        ) 
    );
    sushiFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/24.png",
            "Exclusive Four-Piece Sushi (Sleet Set)",
            "Four pieces of nigiri sushi inspired by thick sleet. This store-exclusive set was made with all the chef's might."
        ) 
    );

    //--- Appetizers ---

    const apps = createMenuSection(
        "apps",
        "Appetizers",
        "appsFoodContainer"
    );
    menu.appendChild(apps);

    const appsFoodContainer = apps.querySelector(".appsFoodContainer");

    appsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/20.png",
            "Miso Soup",
            "This bowl of soup uses well-aged miso. Even the stock is something special."
        ) 
    );
    appsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/25.png",
            "Miso Soup",
            "The clear broth is chock-full of umami. This store- exclusive dish is a work of passion."
        ) 
    );
    appsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/58.png",
            "Hot and Sour Soup",
            "This soup's thickness keeps it warm longer. The sourness of the seasonings is delicious."
        ) 
    );
    appsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/9.png",
            "Potato Tortilla",
            "Its unpretentious taste is soothing to the heart and palate. One can't go wrong with this classic Paldean tapa."
        ) 
    );
    appsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/51.png",
            "Mustard Rice Ball",
            "The subtle spiciness makes the rice taste sweet. The key to this dish is a light touch—it should not be dense or heavy!"
        ) 
    );
    appsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/65.png",
            "Grilled Rice Ball",
            "These rice balls have been grilled to perfection. The soy sauce-based marinade is very fragrant."
    
        )
    );
    appsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/64.png",
            "Pinchitos",
            "This dish is at its absolute best when freshly made. Its rich aroma whets the appetite."
    
        )
    );
    appsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/10.png",
            "Klawf al Ajillo",
            "A dish for enjoying rare ingredients in a simple way. The leftover oil is good on pasta, too."
        ) 
    );
    appsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/11.png",
            "Seafood Pinchos",
            "The seafood is so fresh you can almost hear the ocean. It is served up in a beautiful arrangement as well."
        ) 
    );
    appsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/13.png",
            "Ceviche",
            "The roasted vegetables have a pronounced umami flavor. They are great as a side dish—or even as hors d'oeuvres."
        ) 
    );
    appsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/28.png",
            "Pickled Toedscool and Cucumber",
            "This dish is perfect as a palate cleanser. The unobtrusive acidity is very comforting."
        ) 
    );
    appsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/45.png",
            "Quesadilla",
            "A simple dish with only cheese and ham as fillings. It has a crispy texture and is easy to eat."
        ) 
    );

    //--- Mains ---

    const mains = createMenuSection(
        "mains",
        "Mains",
        "mainsFoodContainer"
    );
    menu.appendChild(mains);

    const mainsFoodContainer = mains.querySelector(".mainsFoodContainer");

    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/6.png",
            "Paella de Paldea",
            "The various ingredients form a harmony of flavors. This dish truly deserves to bear the name of the region."
        ) 
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/14.png",
            "Smoked Fillet with Herbs",
            "This dish blends the scents of both smoke and herbs. It's almost as if you are eating the aroma itself."
        ) 
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/15.png",
            "Seafood Pasta",
            "	The toppings change with the market's catch of the day. In a sense, the sea decides what this pasta will taste like."
        ) 
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/26.png",
            "Mapo Tofu",
            "	Though affordable, this dish is the real deal. The spicy, tingly taste is as authentic as can be."
        ) 
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/29.png",
            "Pepper Steak",
            "The heavy seasoning of this dish makes it perfect as a side dish or a snack. It is a very popular menu item."
        ) 
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/30.png",
            "Ramen",
            "The owner says he recreated this soy sauce-based ramen from a dish he had while traveling the Kanto region."
        ) 
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/56.png",
            "Dandan Noodles",
            "This dish is notable for its poignant spiciness. Its reasonable price is also part of the appeal."
        ) 
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/82.png",
            "Kitakami Fried Noodles",
            "The Maillard reaction that occurs when browning the sauce leads to an absolutely irresistible aroma and flavor."
    
        )
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/55.png",
            "Soba Noodle Soup",
            "This dish comes with a simple garnish of green onions, so one can enjoy the noodles and broth without distraction."
    
        )
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/31.png",
            "Galette de la Maman",
            "This galette is made from the finest ingredients, refining the dish to its highest possible quality."
        ) 
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/33.png",
            "Ratatouille du Grand-père",
            "A ratatouille made from carefully-selected ingredients, refining the dish beyond measure."
        ) 
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/34.png",
            "Quiche de la Grand-mère",
            "This quiche is made from first-rate ingredients—a dish that is refined to reach the pinnacle of quiches."
        ) 
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/35.png",
            "Pot-au-Feu de la Fille",
            "Cost was not considered when making this pot-au-feu, refining it into the ultimate dish."
        ) 
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/36.png",
            "Dry Curry",
            "This dish is notable for its poignant spiciness. Its reasonable price is also part of the appeal."
        ) 
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/54.png",
            "Bitter Melon Stir‑Fry",
            "This is a recreation of a dish that the head chef encountered during her travels in the Hoenn region."
    
        )
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/60.png",
            "House Special Hot Pot",
            "This soup has an exceedingly rich flavor. It is said that the ingredients are a house secret."
        ) 
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/39.png",
            "Caesar Salad",
            "The mix of greens, veggies, and salad dressing in this dish makes it quite popular."
        ) 
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/40.png",
            "Salisbury Steak with Fried Fixings",
            "One can't go wrong with this signature dish. The generous portions make it popular among youths."
        ) 
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/89.png",
            "Academy Pizza",
            "An extra-large pizza that re-creates the academyâ€™s emblem using plenty of sausage and cheese."
        ) 
    );
    mainsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/92.png",
            "Academy Special",
            "This special is the stuff of dreams. Each dish was selected by Director Cyrano himself, and no expense was spared."
        ) 
    );

    //--- Sides ---

    const sides = createMenuSection(
        "sides",
        "Sides",
        "sidesFoodContainer"
    );
    menu.appendChild(sides);

    const sidesFoodContainer = sides.querySelector(".sidesFoodContainer");

    sidesFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/41.png",
            "Spicy Potatoes",
            "The Scovillain sauce goes perfectly with the crispy fried potatoes."
        ) 
    );
    sidesFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/91.png",
            "Academy Fries",
            "A mountain of fried potatoesâ€”and a monument to the chefâ€™s desire to make sure students are well fed."
        ) 
    );
    sidesFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/53.png",
            "Homemade Umeboshi",
            "This pickled plum dish is so sour it'll numb your tongue. It has a nice kick of saltiness and a hint of umami."
        )
    );

    //--- Desserts ---

    const desserts = createMenuSection(
        "desserts",
        "Desserts",
        "dessertsFoodContainer"
    );
    menu.appendChild(desserts);

    const dessertsFoodContainer = desserts.querySelector(".dessertsFoodContainer");

    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/12.png",
            "Arroz con Leche",
            "The simple, gentle sweetness of this dish is comforting. It's good served chilled or warm."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/27.png",
            "Annin Tofu",
            "The elegant, refreshing sweetness is gentle on the tongue. This dessert is a staple at many tables."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/52.png",
            "Sweet Adzuki Bean Soup",
            "This dish is good for a snack or as a dessert to wrap up a meal. Its gentle sweetness doesn't overstay its welcome."
    
        )
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/32.png",
            "Compote du Fils",
            "This compote is the height of decadence—a dish truly refined to outstanding quality."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/37.png",
            "Chocolate-Vanilla Fruit Parfait",
            "This has enough calories to keep a person going for a day. It is cost-effective for one's stomach."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/38.png",
            "Lemon Gelato",
            "The acidity is stimulating despite its artificial nature. This dessert is perfect after an oily meal."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/42.png",
            "Alfajores",
            "The light, crunchy texture is very enjoyable. These treats go well with slightly bitter coffee."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/57.png",
            "Tofu Pudding",
            "This dish is good freshly made and piping hot, but it's also delicious served cold and drenched in syrup."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/61.png",
            "Churro",
            "	Standard churro. Nothing fancy, but it's tasty all the same."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/62.png",
            "Chocolate Churro",
            "A churro covered in chocolate. Nothing fancy, but it's tasty all the same."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/63.png",
            "Cinnamon Churro",
            "This churro is covered in cinnamon. Nothing fancy, but it's tasty all the same."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/66.png",
            "Strawberry Chocolate Crepe",
            "Made using the Kantonian shop owner's prized recipe, this crepe is topped with strawberries and chocolate."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/67.png",
            "Strawberry Whipped Cream Crepe",
            "Made using the Kantonian shop owner's prized recipe, this crepe is topped with strawberries and whipped cream."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/68.png",
            "Chocolate Banana Crepe",
            "Made using the Kantonian shop owner's prized recipe, this crepe is topped with bananas and chocolate."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/77.png",
            "Strawberry Shaved Ice",
            "This shaved ice is covered in a syrup intended to evoke the sweet-sour flavor of strawberries."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/78.png",
            "Melon Shaved Ice",
            "This shaved ice is covered in a syrup with coloring intended to be reminiscent of melons."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/79.png",
            "Lemon Shaved Ice",
            "The vibrant lemon coloring is pleasing to the eye. This festival staple has no acidity."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/68.png",
            "Alola Blue Shaved Ice",
            "This shaved ice is covered in a syrup that evokes the color of the Alolan sea."
        ) 
    );
    dessertsFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/68.png",
            "Grape Shaved Ice",
            "This shaved ice was created at the request of those who love grapes. The deep purple coloring leaves an impression."
        ) 
    );

    //--- Ice Cream ---

    const iceCream = createMenuSection(
        "iceCream",
        "Ice Cream",
        "iceCreamFoodContainer"
    );
    menu.appendChild(iceCream);

    const iceCreamFoodContainer = iceCream.querySelector(".iceCreamFoodContainer");

    iceCreamFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/69.png",
            "Mint Chocolate Ice Cream",
            "The mint flavor is strong and the chocolate is bitter—a distinct contrast that keeps you coming back for more."
        ) 
    );
    iceCreamFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/70.png",
            "Fizzy-Pop Ice Cream",
            "The texture of this icy treat is delightful—and its light sweetness is, too. You'll never get tired of eating this."
        ) 
    );
    iceCreamFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/71.png",
            "Strawberry Ice Cream",
            "Fresh strawberries are folded into the ice cream, so you can taste their natural sweetness."
        ) 
    );
    iceCreamFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/72.png",
            "Mango Ice Cream",
            "Well-ripened mangoes are carefully selected for this ice cream. Its stunning sweetness may not be for everyone."
        ) 
    );
    iceCreamFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/73.png",
            "Nacli Salt Ice Cream",
            "This is the shop's signature ice cream, using Nacli's salt for its gentler flavor."
        ) 
    );
    iceCreamFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/74.png",
            "Teriyaki Ice Cream",
            "This dish is secretly very popular, with the sweet-and-salty sauce bringing many repeat customers."
        ) 
    );
    iceCreamFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/75.png",
            "Flower Ice Cream (Cup)",
            "A renowned local specialty, made with milk from the land of Kitakami."
        ) 
    );
    iceCreamFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/76.png",
            "Flower Ice Cream (Cone)",
            "It's the same ice cream, but somehow it tastes different served in a cone instead of a cup."
        ) 
    );

    //--- Drinks ---

    const drinks = createMenuSection(
        "drinks",
        "Drinks",
        "drinksFoodContainer"
    );
    menu.appendChild(drinks);

    const drinksFoodContainer = drinks.querySelector(".drinksFoodContainer");

    drinksFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/7.png",
            "Fruit Punch",
            "A variety of fruits weave a deep, rich flavor not found in any other juice."
        ) 
    );
    drinksFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/43.png",
            "Lemon Soda",
            "It has freshly squeezed lemon juice and strong carbonation. It's a drink one wants to gulp down."
        ) 
    );
    drinksFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/44.png",
            "Coffee",
            "A blend of coffee that's slightly on the bitter end. Its fragrant aroma makes it easy to keep drinking."
        ) 
    );
    drinksFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/59.png",
            "Oolong Tea",
            "With its refreshing bitterness and full-bodied aroma, this tea goes well with oily dishes."
        ) 
    );
    drinksFoodContainer.appendChild(
        createMenuItem(
            "https://www.serebii.net/scarletviolet/meals/90.png",
            "Academy Shake",
            "A frosty shake practically overflowing with ice cream and fruit."
        ) 
    );

}
export { createContent };


