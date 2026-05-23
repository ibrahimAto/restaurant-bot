const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: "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" // حط مفتاحك هنا
});

const client = new Client({
    puppeteer: { headless: false },
    authStrategy: new LocalAuth()
});

const ownerNumber = "201094312032@c.us";
const users = {};
let orderId = 1;

client.on("qr", (qr) => {
    qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
    console.log("WhatsApp Bot Ready 🔥");
});

const cooldown = {};
client.on("message", async (message) => {
    const text = message.body.toLowerCase();

if(

    cooldown[message.from] &&
    Date.now() - cooldown[message.from] < 2000

){

    return;

}

cooldown[message.from] = Date.now();

    // ترحيب
    if (
        text.includes("السلام") ||
        text.includes("اهلا") ||
        text.includes("هاي") ||
        text.includes("hello")
    ) {
        message.reply("أهلاً بيك 👋");
    }

    // المنيو
    else if (text === "menu") {
        message.reply(`
🍔 المنيو:

🍔 برجر — 120 جنيه
🍕 بيتزا — 150 جنيه
🍟 بطاطس — 50 جنيه
`);
    }

    // طلب بيتزا
    else if (text.includes("بيتزا") || text.includes("pizza")) {

        users[message.from] = { order: text, price: 150 };
        message.reply("📍 ابعت العنوان");
    }

    // طلب برجر
    else if (text.includes("برجر") || text.includes("burger")) {
       
        users[message.from] = { order: text, price: 120 };
        message.reply("📍 ابعت العنوان");
    }

    // حفظ العنوان
    else if (users[message.from] && !users[message.from].address) {
        users[message.from].address = text;
        message.reply("👤 ابعت اسمك");
    }

    // حفظ الاسم
    else if (users[message.from] && !users[message.from].name) {
        users[message.from].name = text;
        message.reply("📞 ابعت رقم الهاتف");
    }

    // حفظ الهاتف وإنهاء الأوردر
    else if (users[message.from] && !users[message.from].phone) {
        users[message.from].phone = text;

        // إرسال الأوردر لصاحب المطعم
        
        const currentOrderId = orderId++;
        client.sendMessage(
            ownerNumber,
            `
📦 أوردر جديد

🧾 رقم الأوردر:
#${currentOrderId}
🍔 الطلب: ${users[message.from].order}
📍 العنوان: ${users[message.from].address}
👤 الاسم: ${users[message.from].name}
📞 الهاتف: ${users[message.from].phone}
💰 الحساب: ${users[message.from].price} جنيه
`
        );

        // تأكيد للعميل
        message.reply(`
✅ تم تسجيل الأوردر

setTimeout(() => {

    message.reply(
        "👨‍🍳 المطعم أكد طلبك وبدأ التحضير 🔥"
    );

}, 5000);

setTimeout(() => {

    message.reply(
        "🚚 الكابتن استلم الأوردر وهو في الطريق"
    );

}, 10000);

setTimeout(() => {

    message.reply(
        "✅ تم توصيل الأوردر.. بالهنا 😄"
    ); 
setTimeout(() => {

    message.reply(
        "⭐ قيّم تجربتك من 1 لـ 5"
    );

}, 17000);

}, 15000);

🍔 الطلب: ${users[message.from].order}
💰 الحساب: ${users[message.from].price} جنيه
`);

        delete users[message.from];
    }

// إلغاء الأوردر

else if (

    text.includes("الغاء") ||
    text.includes("إلغاء") ||
    text.includes("cancel")

){

    delete users[message.from];

    message.reply("❌ تم إلغاء الأوردر");

}

// تعديل الأوردر

else if (

    text.includes("تعديل") ||
    text.includes("غير") ||
    text.includes("بدل")

){

    message.reply("✏️ ابعت التعديل اللي عايزه");

}

// وقت التوصيل

else if (

    text.includes("التوصيل") ||
    text.includes("هيوصل امتى")
){

    message.reply("🚚 التوصيل خلال 30 لـ 45 دقيقة");

}

// حالة الأوردر

else if (

    text.includes("اوردري") ||
    text.includes("الطلب") ||
    text.includes("وصل لفين")

){

    message.reply("🚚 أوردرك بيتجهز دلوقتي");
}

// التقييم

else if(

    text === "1" ||
    text === "2" ||
    text === "3" ||
    text === "4" ||
    text === "5"

){

    message.reply("❤️ شكراً لتقييمك");

client.sendMessage(
    ownerNumber,
    `
⭐ تقييم جديد

👤 العميل:
${message.from}

⭐ التقييم:
${text}/5
`
);

}
    // AI ردود ذكية
    else {
        try {
            const chatCompletion = await groq.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: `
أنت موظف مطعم ذكي.

اسم المطعم: Chat Food

المنيو:
- برجر 120
- بيتزا 150
- بطاطس 50


رد باللهجة المصرية بشكل قصير ولطيف.

لو العميل طلب صورة قول:
"صور الأكل هتنزل قريب 😄"

لو سأل على التوصيل قول:
"التوصيل من 30 لـ 45 دقيقة 🚚"

لو قال من غير بصل أو إضافات
افهم الطلب عادي.

لو سأل على الأسعار استخدم المنيو الموجودة.

لو العميل عايز يعدل الأوردر ساعده.
`
                    },
                    { role: "user", content: text }
                ],
                model: "llama-3.3-70b-versatile"
            });

            const reply = chatCompletion.choices[0].message.content;
            message.reply(reply);
        } catch (error) {
            console.log(error);
            message.reply("⚠️ AI فيه مشكلة");
        }
    }
});

client.initialize();