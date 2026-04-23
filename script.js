const API_KEY = "AIzaSyAbdPE0IPpdQNHlSyTGu22vP6OD4RaRhUw";

async function callGemini(prompt) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${"AIzaSyAbdPE0IPpdQNHlSyTGu22vP6OD4RaRhUw"}`;

    try {
        const res = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [{ text: prompt }]
                    }
                ]
            })
        });

        const data = await res.json();

        return data.candidates[0].content.parts[0].text;

    } catch (error) {
        return "error";
    }
}



askBtn.onclick = async () => {
    answerOutput.innerText = await callGemini("Answer this: " + questionInput.value);
};


summaryBtn.onclick = async () => {
    summaryOutput.innerText = await callGemini("Summarize this: " + summaryInput.value);
};


ideaBtn.onclick = async () => {
    ideaOutput.innerText = await callGemini("Give 5 ideas on: " + ideaInput.value);
};

defineBtn.onclick = async()=>{
    defineOutput.innerText = await callGemini("definition:" + defineInput.value);
};





