var defaultMenu = [
    { name: "Idli", category: "Breakfast", price: 30, stock: 20 },
    { name: "Dosa", category: "Breakfast", price: 50, stock: 20 },
    { name: "Veg Meals", category: "Lunch", price: 70, stock: 20 },
    { name: "Fried Rice", category: "Lunch", price: 60, stock: 20 },
    { name: "Samosa", category: "Snacks", price: 15, stock: 30 },
    { name: "Tea", category: "Drinks", price: 10, stock: 50 },
    { name: "Coffee", category: "Drinks", price: 15, stock: 50 }
];

function getMenu() {
    var m = localStorage.getItem("menu");
    if (m == null) {
        localStorage.setItem("menu", JSON.stringify(defaultMenu));
        return defaultMenu;
    }
    return JSON.parse(m);
}

function saveMenu(m) {
    localStorage.setItem("menu", JSON.stringify(m));
}

function getOrders() {
    var o = localStorage.getItem("orders");
    if (o == null) {
        return [];
    }
    return JSON.parse(o);
}

function saveOrders(o) {
    localStorage.setItem("orders", JSON.stringify(o));
}

function getUser() {
    var u = localStorage.getItem("user");
    if (u == null) {
        return null;
    }
    return JSON.parse(u);
}

function saveUser(u) {
    localStorage.setItem("user", JSON.stringify(u));
}

function removeUser() {
    localStorage.removeItem("user");
}