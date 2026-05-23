
const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: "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"
});

async function test() {

    try{

        const chatCompletion =
        await groq.chat.completions.create({

            messages: [

                {
                    role: "user",
                    content: "قول اهلا"
                }

            ],
 
             model: "llama-3.3-70b-versatile"

        });

        console.log(
            chatCompletion.choices[0].message.content
        );

    }
    catch(error){

        console.log(error);

    }

}

test();