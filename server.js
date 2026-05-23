const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

const orders = [];

const menu = {
    Burger: 120,
    Pizza: 150,
    Fries: 50
};

app.get("/", (req, res) => {

    res.send("أهلاً بيك في مطعمنا 🍔");

});

app.get("/orders", (req, res) => {

    res.json(orders);

});

app.post("/message", (req, res) => {

    const text = req.body.message;

    if(text === "menu"){

        res.send(`
🍔 المنيو:

Burger - 120
Pizza - 150
Fries - 50
`);

    } else if(text === "orders"){

        res.json(orders);

    } else {

        const data = text.split(",");

        const name = data[0];
        const food = data[1];
        const address = data[2];

        const price = menu[food];

        if(!price){

            return res.send("الأكلة مش موجودة ❌");

        }

        const order = {
            name,
            food,
            address,
            price
        };

        orders.push(order);

        res.send(`
✅ تم استلام طلبك

👤 الاسم: ${name}

🍔 الطلب: ${food}

📍 العنوان: ${address}

💰 السعر: ${price}
`);

    }

});

app.put("/update-order/:index", (req, res) => {

    const index = req.params.index;

    orders[index] = req.body;

    res.send("تم تعديل الأوردر ✏️");

});

app.delete("/delete-order/:index", (req, res) => {

    const index = req.params.index;

    orders.splice(index, 1);

    res.send("تم حذف الأوردر 🗑️");

});

app.listen(3000, () => {

    console.log("server running");

});
