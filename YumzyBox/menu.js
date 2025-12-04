

// // js for filter-btn starts from here

// const filterButtons = document.querySelectorAll('.filter-btn');

// //  start  smooth scrolling
// function filterMenuItems(category) {
    
//         const targetSection = document.getElementById(category);

//         if (targetSection) {
//             targetSection.scrollIntoView({
//                 behavior: 'smooth', 
//                 block: 'start'
//             });
//         }
// }
//  // end  smooth scrolling

// filterButtons.forEach(button => {
//     button.addEventListener('click', () => {

//         const selectedCategory = button.getAttribute('data-category');
//         filterButtons.forEach(btn => btn.classList.remove('active'));
//         button.classList.add('active');

//         filterMenuItems(selectedCategory);
//     });
// });

// // js for filter-btn starts from here


// const menuData = [
//     //  Indian Dishes (ID 1-10)
//     {
//         id: 1, name: "Masala Dosa",category: "indian",price: 150,description: "Crispy crepe filled with spiced potato mash, served with sambar and chutney.",
//         image: "images/dosa.jpg"
//     },
//     {
//         id: 2, name: "Aloo Paratha", category: "indian", price: 80, description: "Whole wheat bread stuffed with spiced potato filling, served with curd.",
//         image: "images/paratha.jpg"
//     },
//     {
//         id: 3,name: "Butter Chicken",category: "indian",price: 350,description: "Chicken pieces cooked in a rich, creamy, and mildly spiced tomato gravy.",
//         image: "images/butter_chicken.jpg"
//     },
//     {
//         id: 4, name: "Veg Biryani", category: "indian", price: 280, description: "Fragrant basmati rice layered with mixed vegetables and aromatic spices.",
//         image: "images/veg_biryani.jpg"
//     },
//     {
//         id: 5,name: "Palak Paneer",category: "indian",price: 260,description: "Cottage cheese cubes cooked in a creamy spinach gravy.",
//         image: "images/palak_paneer.jpg"
//     },
//     {
//         id: 6, name: "Chole Bhature", category: "indian",price: 180, description: "Spicy chickpea curry served with two large fried breads.",
//         image: "images/chole_bhature.jpg"
//     },
//     {
//         id: 7,name: "Tandoori Roti",category: "indian",price: 30,description: "Whole wheat flatbread baked in a clay oven (tandoor).",
//         image: "images/tandoori_roti.jpg"
//     },
//     {
//         id: 8, name: "Samosa (2 Pcs)", category: "indian", price: 60, description: "Fried pastry with a savory spiced potato and pea filling.",
//         image: "images/samosa.jpg"
//     },
//     {
//         id: 9,
//         name: "Dal Makhani",
//         category: "indian",
//         price: 240,
//         description: "Black lentils and kidney beans slow-cooked with butter and cream.",
//         image: "images/dal_makhani.jpg"
//     },
//     {
//         id: 10,
//         name: "Rogan Josh",
//         category: "indian",
//         price: 380,
//         description: "Aromatic lamb curry, a signature dish of Kashmiri cuisine.",
//         image: "images/rogan_josh.jpg"
//     },

//     // --- Chinese Dishes (ID 11-20) ---
//     {
//         id: 11,
//         name: "Manchurian Noodles",
//         category: "chinese",
//         price: 220,
//         description: "Wok-tossed noodles mixed with vegetable manchurian balls.",
//         image: "images/manchurian_noodles.jpg"
//     },
//     {
//         id: 12,
//         name: "Spring Rolls",
//         category: "chinese",
//         price: 180,
//         description: "Crispy fried rolls filled with mixed vegetables.",
//         image: "images/springrolls.jpg"
//     },
//     {
//         id: 13,
//         name: "Chilli Paneer",
//         category: "chinese",
//         price: 270,
//         description: "Fried cottage cheese tossed in a spicy and tangy sauce with bell peppers.",
//         image: "images/chilli_paneer.jpg"
//     },
//     {
//         id: 14,
//         name: "Hakka Noodles (Veg)",
//         category: "chinese",
//         price: 190,
//         description: "Stir-fried noodles with shredded vegetables and soy sauce.",
//         image: "images/hakka_noodles.jpg"
//     },
//     {
//         id: 15,
//         name: "Veg Fried Rice",
//         category: "chinese",
//         price: 180,
//         description: "Wok-tossed rice with mixed vegetables and light seasoning.",
//         image: "images/fried_rice.jpg"
//     },
//     {
//         id: 16,
//         name: "Dim Sum (6 Pcs)",
//         category: "chinese",
//         price: 250,
//         description: "Steamed savory dumplings with a vegetable filling.",
//         image: "images/dim_sum.jpg"
//     },
//     {
//         id: 17,
//         name: "Hot and Sour Soup",
//         category: "chinese",
//         price: 140,
//         description: "A spicy and sour soup with vegetables and mushrooms.",
//         image: "images/hot_sour_soup.jpg"
//     },
//     {
//         id: 18,
//         name: "Kung Pao Chicken",
//         category: "chinese",
//         price: 320,
//         description: "Diced chicken, peanuts, vegetables, and chili peppers stir-fried.",
//         image: "images/kung_pao_chicken.jpg"
//     },
//     {
//         id: 19,
//         name: "Schezwan Rice",
//         category: "chinese",
//         price: 200,
//         description: "Spicy fried rice tossed in vibrant Schezwan sauce.",
//         image: "images/schezwan_rice.jpg"
//     },
//     {
//         id: 20,
//         name: "Wonton Soup",
//         category: "chinese",
//         price: 160,
//         description: "Savory broth with light wonton dumplings.",
//         image: "images/wonton_soup.jpg"
//     },

//     // --- Korean Dishes (ID 21-30) ---
//     {
//         id: 21,
//         name: "Kimchi Jjigae",
//         category: "korean",
//         price: 310,
//         description: "Spicy Korean stew made with fermented kimchi, tofu, and pork/beef (optional).",
//         image: "images/kimchi_jjigae.jpg"
//     },
//     {
//         id: 22,
//         name: "Bibimbap",
//         category: "korean",
//         price: 340,
//         description: "Mixed rice bowl topped with seasoned vegetables, meat (optional), and gochujang.",
//         image: "images/bibimbap.jpg"
//     },
//     {
//         id: 23,
//         name: "Bulgogi",
//         category: "korean",
//         price: 450,
//         description: "Thinly sliced, marinated beef grilled to perfection.",
//         image: "images/bulgogi.jpg"
//     },
//     {
//         id: 24,
//         name: "Japchae",
//         category: "korean",
//         price: 290,
//         description: "Sweet potato glass noodles stir-fried with vegetables and meat.",
//         image: "images/japchae.jpg"
//     },
//     {
//         id: 25,
//         name: "Tteokbokki",
//         category: "korean",
//         price: 280,
//         description: "Spicy stir-fried rice cakes and fish cakes in a gochujang-based sauce.",
//         image: "images/tteokbokki.jpg"
//     },
//     {
//         id: 26,
//         name: "Gimbap",
//         category: "korean",
//         price: 210,
//         description: "Seaweed rice rolls filled with various ingredients, similar to sushi.",
//         image: "images/gimbap.jpg"
//     },
//     {
//         id: 27,
//         name: "Haemul Pajeon",
//         category: "korean",
//         price: 330,
//         description: "Savory Korean pancake with scallions and seafood.",
//         image: "images/haemul_pajeon.jpg"
//     },
//     {
//         id: 28,
//         name: "Korean Fried Chicken",
//         category: "korean",
//         price: 390,
//         description: "Crispy fried chicken tossed in a sweet and spicy glaze.",
//         image: "images/korean_fried_chicken.jpg"
//     },
//     {
//         id: 29,
//         name: "Mandu (Dumplings)",
//         category: "korean",
//         price: 230,
//         description: "Steamed or fried Korean dumplings with a savory filling.",
//         image: "images/mandu.jpg"
//     },
//     {
//         id: 30,
//         name: "Ramyeon (Instant Noodles)",
//         category: "korean",
//         price: 150,
//         description: "Quick and spicy Korean instant noodles with egg and vegetables.",
//         image: "images/ramyeon.jpg"
//     },

//     {
//         id: 31,
//         name: "Margherita Pizza",
//         category: "italian",
//         price: 380,
//         description: "Classic pizza with tomato sauce, fresh mozzarella, and basil.",
//         image: "images/margherita_pizza.jpg"
//     },
//     {
//         id: 32,
//         name: "Spaghetti Aglio e Olio",
//         category: "italian",
//         price: 350,
//         description: "Simple pasta dish with garlic, olive oil, and chili flakes.",
//         image: "images/spaghetti_aglio.jpg"
//     },
//     {
//         id: 33,
//         name: "Fettuccine Alfredo",
//         category: "italian",
//         price: 420,
//         description: "Fettuccine pasta tossed in a rich, creamy cheese sauce.",
//         image: "images/alfredo_pasta.jpg"
//     },
//     {
//         id: 34,
//         name: "Vegetable Lasagna",
//         category: "italian",
//         price: 400,
//         description: "Layered pasta with ricotta cheese, vegetables, and marinara sauce.",
//         image: "images/lasagna.jpg"
//     },
//     {
//         id: 35,
//         name: "Mushroom Risotto",
//         category: "italian",
//         price: 390,
//         description: "Creamy rice dish cooked with Arborio rice and sautéed mushrooms.",
//         image: "images/mushroom_risotto.jpg"
//     },
//     {
//         id: 36,
//         name: "Bruschetta",
//         category: "italian",
//         price: 200,
//         description: "Grilled bread rubbed with garlic and topped with tomatoes and basil.",
//         image: "images/bruschetta.jpg"
//     },
//     {
//         id: 37,
//         name: "Pesto Pasta",
//         category: "italian",
//         price: 360,
//         description: "Pasta coated in a vibrant basil and pine nut pesto sauce.",
//         image: "images/pesto_pasta.jpg"
//     },
//     {
//         id: 38,
//         name: "Minestrone Soup",
//         category: "italian",
//         price: 150,
//         description: "Thick soup of vegetables, sometimes with pasta or rice.",
//         image: "images/minestrone_soup.jpg"
//     },
//     {
//         id: 39,
//         name: "Quattro Formaggi Pizza",
//         category: "italian",
//         price: 450,
//         description: "Pizza topped with a blend of four different cheeses.",
//         image: "images/quattro_formaggi.jpg"
//     },
//     {
//         id: 40,
//         name: "Caprese Salad",
//         category: "italian",
//         price: 290,
//         description: "Simple salad of sliced fresh mozzarella, tomatoes, and sweet basil.",
//         image: "images/caprese_salad.jpg"
//     },

//     // --- Desserts (ID 41-50) ---
//     {
//         id: 41,
//         name: "Chocolate Lava Cake",
//         category: "desserts",
//         price: 250,
//         description: "Warm cake with a molten chocolate center, served with vanilla ice cream.",
//         image: "images/lava_cake.jpg"
//     },
//     {
//         id: 42,
//         name: "Tiramisu",
//         category: "desserts",
//         price: 300,
//         description: "Coffee-flavored Italian dessert made of ladyfingers and mascarpone cheese.",
//         image: "images/tiramisu.jpg"
//     },
//     {
//         id: 43,
//         name: "Gulab Jamun (2 Pcs)",
//         category: "desserts",
//         price: 120,
//         description: "Deep-fried milk-solids balls soaked in a rose-flavored sugar syrup.",
//         image: "images/gulab_jamun.jpg"
//     },
//     {
//         id: 44,
//         name: "New York Cheesecake",
//         category: "desserts",
//         price: 280,
//         description: "Classic rich, dense, and creamy cheesecake.",
//         image: "images/cheesecake.jpg"
//     },
//     {
//         id: 45,
//         name: "Brownie with Ice Cream",
//         category: "desserts",
//         price: 220,
//         description: "Fudgy chocolate brownie served warm with a scoop of ice cream.",
//         image: "images/brownie.jpg"
//     },
//     {
//         id: 46,
//         name: "Panna Cotta",
//         category: "desserts",
//         price: 260,
//         description: "Sweetened cream thickened with gelatin and molded.",
//         image: "images/panna_cotta.jpg"
//     },
//     {
//         id: 47,
//         name: "Rasgulla (2 Pcs)",
//         category: "desserts",
//         price: 100,
//         description: "Spongy, soft cottage cheese balls dipped in light sugar syrup.",
//         image: "images/rasgulla.jpg"
//     },
//     {
//         id: 48,
//         name: "Chocolate Mousse",
//         category: "desserts",
//         price: 240,
//         description: "Light and airy dessert made from whisked egg whites and cream.",
//         image: "images/chocolate_mousse.jpg"
//     },
//     {
//         id: 49,
//         name: "Waffles with Syrup",
//         category: "desserts",
//         price: 230,
//         description: "Crispy waffles served with maple syrup and whipped cream.",
//         image: "images/waffles.jpg"
//     },
//     {
//         id: 50,
//         name: "Kulfi",
//         category: "desserts",
//         price: 110,
//         description: "Traditional Indian frozen dairy dessert, often flavored with pistachios.",
//         image: "images/kulfi.jpg"
//     },

//     // --- Beverages (ID 51-60) ---
//     {
//         id: 51,
//         name: "Masala Chai",
//         category: "beverages",
//         price: 70,
//         description: "Indian tea brewed with aromatic spices and milk.",
//         image: "images/masala_chai.jpg"
//     },
//     {
//         id: 52,
//         name: "Cold Coffee",
//         category: "beverages",
//         price: 160,
//         description: "Chilled coffee blended with milk and sugar.",
//         image: "images/cold_coffee.jpg"
//     },
//     {
//         id: 53,
//         name: "Fresh Lime Soda (Sweet/Salted)",
//         category: "beverages",
//         price: 90,
//         description: "Refreshing mix of fresh lime juice, sugar/salt, and soda.",
//         image: "images/lime_soda.jpg"
//     },
//     {
//         id: 54,
//         name: "Watermelon Juice",
//         category: "beverages",
//         price: 130,
//         description: "Freshly pressed watermelon juice.",
//         image: "images/watermelon_juice.jpg"
//     },
//     {
//         id: 55,
//         name: "Cappuccino",
//         category: "beverages",
//         price: 180,
//         description: "Espresso mixed with steamed milk and topped with foam.",
//         image: "images/cappuccino.jpg"
//     },
//     {
//         id: 56,
//         name: "Mango Lassi",
//         category: "beverages",
//         price: 150,
//         description: "A sweet and creamy Indian drink made with mango pulp and yogurt.",
//         image: "images/mango_lassi.jpg"
//     },
//     {
//         id: 57,
//         name: "Green Tea",
//         category: "beverages",
//         price: 80,
//         description: "Healthy and light tea, served hot.",
//         image: "images/green_tea.jpg"
//     },
//     {
//         id: 58,
//         name: "Iced Tea (Lemon/Peach)",
//         category: "beverages",
//         price: 140,
//         description: "Chilled sweetened tea, flavored with lemon or peach.",
//         image: "images/iced_tea.jpg"
//     },
//     {
//         id: 59,
//         name: "Hot Chocolate",
//         category: "beverages",
//         price: 190,
//         description: "Rich and comforting hot beverage made with melted chocolate and milk.",
//         image: "images/hot_chocolate.jpg"
//     },
//     {
//         id: 60,
//         name: "Mineral Water (1L)",
//         category: "beverages",
//         price: 50,
//         description: "Bottled drinking water.",
//         image: "images/water.jpg"
//     }
// ];


// // creating menu HTML 

// function createmenuItem(item){
//        return`
//        <div class="menu-item-cart" data-category="${item.category}">
//             <img src="${item.image}" alt="${item.name}" class="item-image">
//             <div class="item-details">
//               <h3 class="item-name">${item.name}</h3>
//              <p class="item-description">${item.description}</p>

//              <div class="item-footer">
//               <span class="item-price">${item.price}</span>
//               <button class="add-to-cart-btn" data-id="${item.id}">Add</button>
//              </div>
//             </div>
//           </div>
//           `;
// }

 
// // now will apply foreach and return data on screen

//    function getMenuItem(){
//     const Indiancontainer = document.getElementById('indian-menu-list');
//     const Chinesecontainer = document.getElementById('chinese-menu-list');
//     const Koreancontainer = document.getElementById('Korean-menu-list');
//     const Italiancontainer = document.getElementById('Italian-menu-list');
//     const Dessertcontainer = document.getElementById('Dessert-menu-list');
//     const Beveragescontainer = document.getElementById('Beverages-menu-list');


//     menuData.forEach(item => {
//         const itemHtml = createmenuItem(item);

//         if(item.category==="indian"){
//           Indiancontainer.innerHTML += itemHtml;
//         }
//         else if(item.category==="chinese"){
//           Chinesecontainer.innerHTML += itemHtml;
//         }
//           else if(item.category==="korean"){
//          Koreancontainer.innerHTML += itemHtml;
//         }
//           else if(item.category==="italian"){
//           Italiancontainer.innerHTML += itemHtml;
//         }
//           else if(item.category==="desserts"){
//           Dessertcontainer.innerHTML += itemHtml;
//         }
//           else if(item.category==="beverages"){
//           Beveragescontainer.innerHTML += itemHtml;
//         }
//     });
//    }

//   getMenuItem();






//   // --- Cart Management Functions (menu.js के अंत में जोड़ें) ---

// // 1. localStorage से Cart को प्राप्त करना
// function getCart() {
//     const cart = localStorage.getItem('yumzyboxCart');
//     return cart ? JSON.parse(cart) : [];
// }

// // 2. Cart को localStorage में सेव करना
// function saveCart(cart) {
//     localStorage.setItem('yumzyboxCart', JSON.stringify(cart));
//     updateCartCount(cart); 
//     // alert('Item added to cart!'); // Professional UX के लिए alert हटा सकते हैं
// }

// // 3. कार्ट बटन (🛒) पर संख्या दिखाने का फ़ंक्शन
// function updateCartCount(cart) {
//     const cartButton = document.getElementById('cart');
//     // .reduce() का उपयोग करके सभी items की quantity का योग करें
//     const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
//     // कार्ट बटन के टेक्स्ट को अपडेट करें
//     if (cartButton) {
//         // totalItems 0 होने पर सिर्फ 🛒 दिखाएं, वरना 🛒 (N) दिखाएं
//         cartButton.innerHTML = totalItems > 0 ? `🛒 <span style="font-size: 0.9em;">(${totalItems})</span>` : `🛒`;
//     }
// }

// // 4. कार्ट में आइटम जोड़ना
// function addItemToCart(itemId) {
//     let cart = getCart();
//     // menuData array से item ID के आधार पर पूरा item ऑब्जेक्ट ढूंढें (parseInt का उपयोग करें क्योंकि data-id string हो सकता है)
//     const itemToAdd = menuData.find(item => item.id === parseInt(itemId));

//     if (!itemToAdd) {
//         console.error(`Item with ID ${itemId} not found in menuData.`);
//         return;
//     }

//     const existingItem = cart.find(item => item.id === parseInt(itemId));

//     if (existingItem) {
//         existingItem.quantity += 1;
//     } else {
//         // item का सिर्फ आवश्यक डेटा ही सेव करें
//         cart.push({
//             id: itemToAdd.id,
//             name: itemToAdd.name,
//             price: itemToAdd.price,
//             image: itemToAdd.image, // cart page पर image दिखाने के लिए
//             quantity: 1
//         });
//     }
    
//     saveCart(cart);
// }

// // 5. सभी 'Add' बटनों पर Event Listener जोड़ना
// function setupAddToCartListeners() {
//     // getMenuItem() के बाद इसे कॉल करना सुनिश्चित करें
//     const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

//     addToCartButtons.forEach(button => {
//         button.addEventListener('click', (event) => {
//             const selectedItemId = event.target.getAttribute('data-id');
//             addItemToCart(selectedItemId);
//         });
//     });
// }

// // --- Initialization ---

// // getMenuItem() के बाद इन फंक्शन्स को कॉल करें
// // getMenuItem();  // यह आपके कोड में पहले से ही है

// setupAddToCartListeners();

// // Page Load पर कार्ट बटन की संख्या अपडेट करें
// updateCartCount(getCart());

















// js for filter-btn starts from here

const filterButtons = document.querySelectorAll('.filter-btn');

//  start  smooth scrolling
function filterMenuItems(category) {
    
    const targetSection = document.getElementById(category);

    if (targetSection) {
        targetSection.scrollIntoView({
            behavior: 'smooth', 
            block: 'start'
        });
    }
}
 // end  smooth scrolling

filterButtons.forEach(button => {
    button.addEventListener('click', () => {

        const selectedCategory = button.getAttribute('data-category');
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        filterMenuItems(selectedCategory);
    });
});

// js for filter-btn ends here

// --- Menu Data ---
const menuData = [
    //  Indian Dishes (ID 1-10)
    {
        id: 1, name: "Masala Dosa",category: "indian",price: 150,description: "Crispy crepe filled with spiced potato mash, served with sambar and chutney.",
        image: "images/dosa.jpg"
    },
    {
        id: 2, name: "Aloo Paratha", category: "indian", price: 80, description: "Whole wheat bread stuffed with spiced potato filling, served with curd.",
        image: "images/paratha.jpg"
    },
    {
        id: 3,name: "Butter Chicken",category: "indian",price: 350,description: "Chicken pieces cooked in a rich, creamy, and mildly spiced tomato gravy.",
        image: "images/butter_chicken.jpg"
    },
    {
        id: 4, name: "Veg Biryani", category: "indian", price: 280, description: "Fragrant basmati rice layered with mixed vegetables and aromatic spices.",
        image: "images/veg_biryani.jpg"
    },
    {
        id: 5,name: "Palak Paneer",category: "indian",price: 260,description: "Cottage cheese cubes cooked in a creamy spinach gravy.",
        image: "images/palak_paneer.jpg"
    },
    {
        id: 6, name: "Chole Bhature", category: "indian",price: 180, description: "Spicy chickpea curry served with two large fried breads.",
        image: "images/chole_bhature.jpg"
    },
    {
        id: 7,name: "Tandoori Roti",category: "indian",price: 30,description: "Whole wheat flatbread baked in a clay oven (tandoor).",
        image: "images/tandoori_roti.jpg"
    },
    {
        id: 8, name: "Samosa (2 Pcs)", category: "indian", price: 60, description: "Fried pastry with a savory spiced potato and pea filling.",
        image: "images/samosa.jpg"
    },
    {
        id: 9,
        name: "Dal Makhani",
        category: "indian",
        price: 240,
        description: "Black lentils and kidney beans slow-cooked with butter and cream.",
        image: "images/dal_makhani.jpg"
    },
    {
        id: 10,
        name: "Rogan Josh",
        category: "indian",
        price: 380,
        description: "Aromatic lamb curry, a signature dish of Kashmiri cuisine.",
        image: "images/rogan_josh.jpg"
    },

    // --- Chinese Dishes (ID 11-20) ---
    {
        id: 11,
        name: "Manchurian Noodles",
        category: "chinese",
        price: 220,
        description: "Wok-tossed noodles mixed with vegetable manchurian balls.",
        image: "images/manchurian_noodles.jpg"
    },
    {
        id: 12,
        name: "Spring Rolls",
        category: "chinese",
        price: 180,
        description: "Crispy fried rolls filled with mixed vegetables.",
        image: "images/springrolls.jpg"
    },
    {
        id: 13,
        name: "Chilli Paneer",
        category: "chinese",
        price: 270,
        description: "Fried cottage cheese tossed in a spicy and tangy sauce with bell peppers.",
        image: "images/chilli_paneer.jpg"
    },
    {
        id: 14,
        name: "Hakka Noodles (Veg)",
        category: "chinese",
        price: 190,
        description: "Stir-fried noodles with shredded vegetables and soy sauce.",
        image: "images/hakka_noodles.jpg"
    },
    {
        id: 15,
        name: "Veg Fried Rice",
        category: "chinese",
        price: 180,
        description: "Wok-tossed rice with mixed vegetables and light seasoning.",
        image: "images/fried_rice.jpg"
    },
    {
        id: 16,
        name: "Dim Sum (6 Pcs)",
        category: "chinese",
        price: 250,
        description: "Steamed savory dumplings with a vegetable filling.",
        image: "images/dim_sum.jpg"
    },
    {
        id: 17,
        name: "Hot and Sour Soup",
        category: "chinese",
        price: 140,
        description: "A spicy and sour soup with vegetables and mushrooms.",
        image: "images/hot_sour_soup.jpg"
    },
    {
        id: 18,
        name: "Kung Pao Chicken",
        category: "chinese",
        price: 320,
        description: "Diced chicken, peanuts, vegetables, and chili peppers stir-fried.",
        image: "images/kung_pao_chicken.jpg"
    },
    {
        id: 19,
        name: "Schezwan Rice",
        category: "chinese",
        price: 200,
        description: "Spicy fried rice tossed in vibrant Schezwan sauce.",
        image: "images/schezwan_rice.jpg"
    },
    {
        id: 20,
        name: "Wonton Soup",
        category: "chinese",
        price: 160,
        description: "Savory broth with light wonton dumplings.",
        image: "images/wonton_soup.jpg"
    },

    // --- Korean Dishes (ID 21-30) ---
    {
        id: 21,
        name: "Kimchi Jjigae",
        category: "korean",
        price: 310,
        description: "Spicy Korean stew made with fermented kimchi, tofu, and pork/beef (optional).",
        image: "images/kimchi_jjigae.jpg"
    },
    {
        id: 22,
        name: "Bibimbap",
        category: "korean",
        price: 340,
        description: "Mixed rice bowl topped with seasoned vegetables, meat (optional), and gochujang.",
        image: "images/bibimbap.jpg"
    },
    {
        id: 23,
        name: "Bulgogi",
        category: "korean",
        price: 450,
        description: "Thinly sliced, marinated beef grilled to perfection.",
        image: "images/bulgogi.jpg"
    },
    {
        id: 24,
        name: "Japchae",
        category: "korean",
        price: 290,
        description: "Sweet potato glass noodles stir-fried with vegetables and meat.",
        image: "images/japchae.jpg"
    },
    {
        id: 25,
        name: "Tteokbokki",
        category: "korean",
        price: 280,
        description: "Spicy stir-fried rice cakes and fish cakes in a gochujang-based sauce.",
        image: "images/tteokbokki.jpg"
    },
    {
        id: 26,
        name: "Gimbap",
        category: "korean",
        price: 210,
        description: "Seaweed rice rolls filled with various ingredients, similar to sushi.",
        image: "images/gimbap.jpg"
    },
    {
        id: 27,
        name: "Haemul Pajeon",
        category: "korean",
        price: 330,
        description: "Savory Korean pancake with scallions and seafood.",
        image: "images/haemul_pajeon.jpg"
    },
    {
        id: 28,
        name: "Korean Fried Chicken",
        category: "korean",
        price: 390,
        description: "Crispy fried chicken tossed in a sweet and spicy glaze.",
        image: "images/korean_fried_chicken.jpg"
    },
    {
        id: 29,
        name: "Mandu (Dumplings)",
        category: "korean",
        price: 230,
        description: "Steamed or fried Korean dumplings with a savory filling.",
        image: "images/mandu.jpg"
    },
    {
        id: 30,
        name: "Ramyeon (Instant Noodles)",
        category: "korean",
        price: 150,
        description: "Quick and spicy Korean instant noodles with egg and vegetables.",
        image: "images/ramyeon.jpg"
    },

    // --- Italian Dishes (ID 31-40) ---
    {
        id: 31,
        name: "Margherita Pizza",
        category: "italian",
        price: 380,
        description: "Classic pizza with tomato sauce, fresh mozzarella, and basil.",
        image: "images/margherita_pizza.jpg"
    },
    {
        id: 32,
        name: "Spaghetti Aglio e Olio",
        category: "italian",
        price: 350,
        description: "Simple pasta dish with garlic, olive oil, and chili flakes.",
        image: "images/spaghetti_aglio.jpg"
    },
    {
        id: 33,
        name: "Fettuccine Alfredo",
        category: "italian",
        price: 420,
        description: "Fettuccine pasta tossed in a rich, creamy cheese sauce.",
        image: "images/alfredo_pasta.jpg"
    },
    {
        id: 34,
        name: "Vegetable Lasagna",
        category: "italian",
        price: 400,
        description: "Layered pasta with ricotta cheese, vegetables, and marinara sauce.",
        image: "images/lasagna.jpg"
    },
    {
        id: 35,
        name: "Mushroom Risotto",
        category: "italian",
        price: 390,
        description: "Creamy rice dish cooked with Arborio rice and sautéed mushrooms.",
        image: "images/mushroom_risotto.jpg"
    },
    {
        id: 36,
        name: "Bruschetta",
        category: "italian",
        price: 200,
        description: "Grilled bread rubbed with garlic and topped with tomatoes and basil.",
        image: "images/bruschetta.jpg"
    },
    {
        id: 37,
        name: "Pesto Pasta",
        category: "italian",
        price: 360,
        description: "Pasta coated in a vibrant basil and pine nut pesto sauce.",
        image: "images/pesto_pasta.jpg"
    },
    {
        id: 38,
        name: "Minestrone Soup",
        category: "italian",
        price: 150,
        description: "Thick soup of vegetables, sometimes with pasta or rice.",
        image: "images/minestrone_soup.jpg"
    },
    {
        id: 39,
        name: "Quattro Formaggi Pizza",
        category: "italian",
        price: 450,
        description: "Pizza topped with a blend of four different cheeses.",
        image: "images/quattro_formaggi.jpg"
    },
    {
        id: 40,
        name: "Caprese Salad",
        category: "italian",
        price: 290,
        description: "Simple salad of sliced fresh mozzarella, tomatoes, and sweet basil.",
        image: "images/caprese_salad.jpg"
    },

    // --- Desserts (ID 41-50) ---
    {
        id: 41,
        name: "Chocolate Lava Cake",
        category: "desserts",
        price: 250,
        description: "Warm cake with a molten chocolate center, served with vanilla ice cream.",
        image: "images/lava_cake.jpg"
    },
    {
        id: 42,
        name: "Tiramisu",
        category: "desserts",
        price: 300,
        description: "Coffee-flavored Italian dessert made of ladyfingers and mascarpone cheese.",
        image: "images/tiramisu.jpg"
    },
    {
        id: 43,
        name: "Gulab Jamun (2 Pcs)",
        category: "desserts",
        price: 120,
        description: "Deep-fried milk-solids balls soaked in a rose-flavored sugar syrup.",
        image: "images/gulab_jamun.jpg"
    },
    {
        id: 44,
        name: "New York Cheesecake",
        category: "desserts",
        price: 280,
        description: "Classic rich, dense, and creamy cheesecake.",
        image: "images/cheesecake.jpg"
    },
    {
        id: 45,
        name: "Brownie with Ice Cream",
        category: "desserts",
        price: 220,
        description: "Fudgy chocolate brownie served warm with a scoop of ice cream.",
        image: "images/brownie.jpg"
    },
    {
        id: 46,
        name: "Panna Cotta",
        category: "desserts",
        price: 260,
        description: "Sweetened cream thickened with gelatin and molded.",
        image: "images/panna_cotta.jpg"
    },
    {
        id: 47,
        name: "Rasgulla (2 Pcs)",
        category: "desserts",
        price: 100,
        description: "Spongy, soft cottage cheese balls dipped in light sugar syrup.",
        image: "images/rasgulla.jpg"
    },
    {
        id: 48,
        name: "Chocolate Mousse",
        category: "desserts",
        price: 240,
        description: "Light and airy dessert made from whisked egg whites and cream.",
        image: "images/chocolate_mousse.jpg"
    },
    {
        id: 49,
        name: "Waffles with Syrup",
        category: "desserts",
        price: 230,
        description: "Crispy waffles served with maple syrup and whipped cream.",
        image: "images/waffles.jpg"
    },
    {
        id: 50,
        name: "Kulfi",
        category: "desserts",
        price: 110,
        description: "Traditional Indian frozen dairy dessert, often flavored with pistachios.",
        image: "images/kulfi.jpg"
    },

    // --- Beverages (ID 51-60) ---
    {
        id: 51,
        name: "Masala Chai",
        category: "beverages",
        price: 70,
        description: "Indian tea brewed with aromatic spices and milk.",
        image: "images/masala_chai.jpg"
    },
    {
        id: 52,
        name: "Cold Coffee",
        category: "beverages",
        price: 160,
        description: "Chilled coffee blended with milk and sugar.",
        image: "images/cold_coffee.jpg"
    },
    {
        id: 53,
        name: "Fresh Lime Soda (Sweet/Salted)",
        category: "beverages",
        price: 90,
        description: "Refreshing mix of fresh lime juice, sugar/salt, and soda.",
        image: "images/lime_soda.jpg"
    },
    {
        id: 54,
        name: "Watermelon Juice",
        category: "beverages",
        price: 130,
        description: "Freshly pressed watermelon juice.",
        image: "images/watermelon_juice.jpg"
    },
    {
        id: 55,
        name: "Cappuccino",
        category: "beverages",
        price: 180,
        description: "Espresso mixed with steamed milk and topped with foam.",
        image: "images/cappuccino.jpg"
    },
    {
        id: 56,
        name: "Mango Lassi",
        category: "beverages",
        price: 150,
        description: "A sweet and creamy Indian drink made with mango pulp and yogurt.",
        image: "images/mango_lassi.jpg"
    },
    {
        id: 57,
        name: "Green Tea",
        category: "beverages",
        price: 80,
        description: "Healthy and light tea, served hot.",
        image: "images/green_tea.jpg"
    },
    {
        id: 58,
        name: "Iced Tea (Lemon/Peach)",
        category: "beverages",
        price: 140,
        description: "Chilled sweetened tea, flavored with lemon or peach.",
        image: "images/iced_tea.jpg"
    },
    {
        id: 59,
        name: "Hot Chocolate",
        category: "beverages",
        price: 190,
        description: "Rich and comforting hot beverage made with melted chocolate and milk.",
        image: "images/hot_chocolate.jpg"
    },
    {
        id: 60,
        name: "Mineral Water (1L)",
        category: "beverages",
        price: 50,
        description: "Bottled drinking water.",
        image: "images/water.jpg"
    }
];


// creating menu HTML 

function createmenuItem(item){
    return`
    <div class="menu-item-cart" data-category="${item.category}">
        <img src="${item.image}" alt="${item.name}" class="item-image">
        <div class="item-details">
          <h3 class="item-name">${item.name}</h3>
         <p class="item-description">${item.description}</p>

         <div class="item-footer">
          <span class="item-price">₹${item.price}</span>
          <button class="add-to-cart-btn" data-id="${item.id}">Add</button>
         </div>
        </div>
      </div>
      `;
}

 
// now will apply foreach and return data on screen

    function getMenuItem(){
    const Indiancontainer = document.getElementById('indian-menu-list');
    const Chinesecontainer = document.getElementById('chinese-menu-list');
    const Koreancontainer = document.getElementById('Korean-menu-list');
    const Italiancontainer = document.getElementById('Italian-menu-list');
    const Dessertcontainer = document.getElementById('Dessert-menu-list');
    const Beveragescontainer = document.getElementById('Beverages-menu-list');


    menuData.forEach(item => {
        const itemHtml = createmenuItem(item);

        if(item.category==="indian"){
          Indiancontainer.innerHTML += itemHtml;
        }
        else if(item.category==="chinese"){
          Chinesecontainer.innerHTML += itemHtml;
        }
          else if(item.category==="korean"){
          Koreancontainer.innerHTML += itemHtml;
        }
          else if(item.category==="italian"){
          Italiancontainer.innerHTML += itemHtml;
        }
          else if(item.category==="desserts"){
          Dessertcontainer.innerHTML += itemHtml;
        }
          else if(item.category==="beverages"){
          Beveragescontainer.innerHTML += itemHtml;
        }
    });
    }

 getMenuItem();






// --- Cart Management Functions ---

// 1. Check if a user is currently logged in
function isUserLoggedIn() {
    // Check if 'loggedInUser' exists in localStorage
    return localStorage.getItem('loggedInUser') !== null;
}


// 2. localStorage से Cart को प्राप्त करना
function getCart() {
    const cart = localStorage.getItem('yumzyboxCart');
    return cart ? JSON.parse(cart) : [];
}

// 3. Cart को localStorage में सेव करना
function saveCart(cart) {
    localStorage.setItem('yumzyboxCart', JSON.stringify(cart));
    updateCartCount(cart); 
}

// 4. कार्ट बटन (🛒) पर संख्या दिखाने का फ़ंक्शन
function updateCartCount(cart) {
    const cartButton = document.getElementById('cart');
    // .reduce() का उपयोग करके सभी items की quantity का योग करें
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // कार्ट बटन के टेक्स्ट को अपडेट करें
    if (cartButton) {
        // totalItems 0 होने पर सिर्फ 🛒 दिखाएं, वरना 🛒 (N) दिखाएं
        cartButton.innerHTML = totalItems > 0 ? `🛒 <span style="font-size: 0.9em; font-weight: bold; color: #ff6a00;">(${totalItems})</span>` : `🛒`;
    }
}

// 5. कार्ट में आइटम जोड़ना
function addItemToCart(itemId) {
    let cart = getCart();
    
    // menuData array से item ID के आधार पर पूरा item ऑब्जेक्ट ढूंढें
    const itemToAdd = menuData.find(item => item.id === parseInt(itemId));

    if (!itemToAdd) {
        console.error(`Item with ID ${itemId} not found in menuData.`);
        return;
    }

    const existingItem = cart.find(item => item.id === parseInt(itemId));

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        // item का सिर्फ आवश्यक डेटा ही सेव करें
        cart.push({
            id: itemToAdd.id,
            name: itemToAdd.name,
            price: itemToAdd.price,
            image: itemToAdd.image, 
            quantity: 1
        });
    }
    
    saveCart(cart);
    alert(`${itemToAdd.name} added to cart!`);
}

// 6. सभी 'Add' बटनों पर Event Listener जोड़ना (Main Logic Change Here)
function setupAddToCartListeners() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            
            // 🛑 CHECK LOGIN STATUS 🛑
            if (!isUserLoggedIn()) {
                // अगर यूज़र लॉग इन नहीं है, तो उसे Login पेज पर रीडायरेक्ट करें
                alert("Please log in to add items to your cart.");
                window.location.href = 'login.html'; 
                return; // आगे की प्रोसेस को रोकें
            }
            
            // अगर यूज़र लॉग इन है, तो कार्ट में आइटम जोड़ें
            const selectedItemId = event.target.getAttribute('data-id');
            addItemToCart(selectedItemId);
        });
    });
}

// --- Initialization ---

setupAddToCartListeners();

// Page Load पर कार्ट बटन की संख्या अपडेट करें
updateCartCount(getCart());