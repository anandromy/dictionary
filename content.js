let popupBox = null;

document.addEventListener("mouseup", async function(e) {
    const selectedText = window.getSelection().toString().trim();
    if(selectedText.length === 0) return;

    try{
        const response = await fetch(
            `https://api.dictionaryapi.dev/api/v2/entries/en/${selectedText}`
        );
        const data = await response.json()
        const meaning = data[0]?.meanings[0]?.definitions[0]?.definition || "No definition found.";
        showPopup(e.pageX, e.pageY, meaning);
    }catch (error) {
        showPopup(e.pageX, e.pageY, "Error fetching definition.")
    }
});

function showPopup(x, y, text) {
    if(popupBox) popupBox.remove();
    popupBox = document.createElement("div");
    
    popupBox.style.position = "absolute"
    popupBox.style.left = x + "px";
    popupBox.style.top = y + "px";
    popupBox.style.background = "#1e1e1e";
    popupBox.style.color = "#fff";
    popupBox.style.padding = "14px";
    popupBox.style.borderRadius = "10px";
    popupBox.style.maxWidth = "320px";
    popupBox.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.3)";
    popupBox.style.fondSize = "14px";
    popupBox.style.lineHeight = "1.5";
    popupBox.style.zIndex = 10000;

    popupBox.style.display = "flex";
    popupBox.style.flexDirection = "column";
    popupBox.style.gap = "8px";

    const closeBtn = document.createElement("span");
    closeBtn.innerText = "✕";
    closeBtn.style.cursor = "pointer";
    closeBtn.style.fontWeight = "bold";
    closeBtn.style.fontSize = "16px";

    closeBtn.addEventListener("click", () => {
        popupBox.remove();
    })

    const content = document.createElement("div")
    content.innerText = text;

    popupBox.appendChild(closeBtn);
    popupBox.appendChild(content);
    document.body.appendChild(popupBox);
}