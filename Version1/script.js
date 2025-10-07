document.addEventListener("DOMContentLoaded", () => {
    const upload = document.getElementById("upload");
    const wallpaperBtn = document.getElementById("wallpaper-btn");

    // Button click → trigger hidden file input
    wallpaperBtn.addEventListener("click", () => {
        upload.click();
    });

    // When user uploads a new wallpaper
    upload.addEventListener("change", (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const imgUrl = e.target.result;
                if (imgUrl) {
                    document.body.style.backgroundImage = `url("${imgUrl}")`;

                    // Save wallpaper
                    chrome.storage.local.set({ wallpaper: imgUrl }, () => {
                        if (chrome.runtime.lastError) {
                            console.error("Storage error:", chrome.runtime.lastError);
                        }
                    });
                }
            };
            reader.readAsDataURL(file);
        }
    });

    // Load saved wallpaper
    chrome.storage.local.get("wallpaper", (data) => {
        if (data.wallpaper) {
            document.body.style.backgroundImage = `url("${data.wallpaper}")`;
        }
    });
});
