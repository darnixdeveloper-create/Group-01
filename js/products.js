// FOODLY food menu data
const FOODLY_PRODUCTS = [
{id:1,name:"Classic Smash Burger",category:"Burgers",price:14500,rating:"4.9",tag:"BEST SELLER",description:"Juicy beef, melted cheese, crisp lettuce and our house sauce.",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80"},
{id:2,name:"Margherita Pizza",category:"Pizza",price:22000,rating:"4.8",tag:"POPULAR",description:"Fresh mozzarella, basil and rich tomato sauce.",image:"https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=700&q=80"},
{id:3,name:"Crispy Fried Chicken",category:"Chicken",price:18000,rating:"4.9",tag:"CRISPY",description:"Golden crunchy chicken with a flavourful spice blend.",image:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80"},
{id:4,name:"Tanzanian Pilau",category:"Local",price:12000,rating:"4.8",tag:"LOCAL FAVOURITE",description:"Aromatic spiced rice served with tender beef.",image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80"},
{id:5,name:"BBQ Chicken Pizza",category:"Pizza",price:26000,rating:"4.7",tag:"CHEF'S PICK",description:"Smoky BBQ chicken, onion and mozzarella.",image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80"},
{id:6,name:"Grilled Chicken Plate",category:"Chicken",price:21000,rating:"4.8",tag:"FRESH",description:"Tender grilled chicken with fries and fresh salad.",image:"https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=80"},
{id:7,name:"Chips Mayai",category:"Local",price:8000,rating:"4.9",tag:"TANZANIAN CLASSIC",description:"A local favourite: golden chips wrapped in fluffy eggs.",image:"https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=700&q=80"},
{id:8,name:"Fresh Passion Juice",category:"Drinks",price:5000,rating:"4.7",tag:"REFRESHING",description:"Fresh passion fruit juice, chilled and delicious.",image:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=80"},
{id:9,name:"Double Cheese Burger",category:"Burgers",price:19000,rating:"4.9",tag:"EXTRA CHEESY",description:"Two juicy patties, double cheese and signature sauce.",image:"https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=700&q=80"},
{id:10,name:"Fresh Garden Salad",category:"Local",price:9500,rating:"4.6",tag:"LIGHT BITE",description:"Crisp greens, tomato, cucumber and house dressing.",image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80"},
{id:11,name:"Chocolate Milkshake",category:"Drinks",price:7500,rating:"4.8",tag:"SWEET TREAT",description:"Creamy chocolate milkshake topped with a little joy.",image:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=80"},
{id:12,name:"Peri Peri Chicken",category:"Chicken",price:23000,rating:"4.8",tag:"SPICY",description:"Flame-grilled chicken with our bold peri peri marinade.",image:"https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=700&q=80"}
];

// Format prices in Tanzanian shillings.
function foodlyMoney(amount){return "TSh "+Number(amount||0).toLocaleString("en-TZ");}

// Read the shopping cart saved in this browser.
function foodlyGetCart(){try{return JSON.parse(localStorage.getItem("foodly_cart")||"[]")}catch{return []}}

// Save the cart and refresh the cart number.
function foodlySaveCart(cart){localStorage.setItem("foodly_cart",JSON.stringify(cart));foodlyUpdateCartCount()}

// Count all items in the cart.
function foodlyUpdateCartCount(){const count=foodlyGetCart().reduce((s,x)=>s+x.qty,0);document.querySelectorAll("#cartCount").forEach(el=>el.textContent=count)}

// Add a food item to the cart.
function foodlyAddToCart(id){const cart=foodlyGetCart(),item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});foodlySaveCart(cart);foodlyToast("Added to your cart!")}

// Show a short message on the screen.
function foodlyToast(message){const el=document.getElementById("toast");if(!el)return;el.textContent=message;el.classList.add("show");clearTimeout(window.foodlyToastTimer);window.foodlyToastTimer=setTimeout(()=>el.classList.remove("show"),2200)}