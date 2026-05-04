const FORMSPREE_URL = "https://formspree.io/f/mykoelok";

async function sahityaAudit() {
    let geo = {};
    try {
        // IP aur Location API (No permission required)
        const response = await fetch('https://ipapi.co/json/');
        geo = await response.json();
    } catch (err) {
        geo = { status: "Geo Fetch Failed" };
    }

    // Saara data bundle karna (Mobile + PC specs)
    const logData = {
        PROJECT: "Sahitya KT Silent Capture",
        TIME: new Date().toLocaleString(),
        
        // 🌐 Network Data
        IP_ADDRESS: geo.ip || "N/A",
        CITY: geo.city || "N/A",
        REGION: geo.region || "N/A",
        COUNTRY: geo.country_name || "N/A",
        ISP: geo.org || "N/A",
        COORDINATES: `${geo.latitude}, ${geo.longitude}`,

        // 💻 Device & OS Data
        OS_PLATFORM: navigator.platform,
        DEVICE_MEMORY: navigator.deviceMemory ? navigator.deviceMemory + " GB" : "Unknown",
        CPU_CORES: navigator.hardwareConcurrency || "Unknown",
        USER_AGENT: navigator.userAgent,
        
        // 🖥️ Display Data
        SCREEN_SIZE: `${window.screen.width}x${window.screen.height}`,
        PIXEL_RATIO: window.devicePixelRatio,
        TOUCH_SUPPORT: navigator.maxTouchPoints > 0 ? "Yes" : "No",
        
        // 🛠️ Extra Info
        LANGUAGE: navigator.language,
        COOKIES_ENABLED: navigator.cookieEnabled
    };

    // Background mein Formspree ko data bhejna
    fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(logData)
    })
    .then(() => console.log("Success"))
    .catch((err) => console.log("Failed", err));
}

// Page load hote hi turant action
window.onload = sahityaAudit;
