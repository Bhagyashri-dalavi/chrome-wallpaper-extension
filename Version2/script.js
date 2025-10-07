document.addEventListener("DOMContentLoaded", () => {
    const upload = document.getElementById("upload");
    const wallpaperBtn = document.getElementById("wallpaper-btn");
    const searchInput = document.getElementById("search");

    // Change wallpaper
    wallpaperBtn.addEventListener("click", () => upload.click());

    upload.addEventListener("change", (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const imgUrl = e.target.result;
                if (imgUrl) {
                    document.body.style.backgroundImage = `url("${imgUrl}")`;
                    chrome.storage.local.set({ wallpaper: imgUrl });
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

    // Google Search box functionality
    searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const query = searchInput.value.trim();
            if (query.startsWith("http")) {
                window.location.href = query;
            } else {
                window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
            }
        }
    });
});
