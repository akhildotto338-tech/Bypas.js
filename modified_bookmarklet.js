javascript:(function(){
    window.ZXI_BOOKMARK_LOAD=true;
    var a=['aHR0cHM6Ly96eGktZmlsZS1sb2FkZXIuYWg0NzM0NTM2LndvcmtlcnMuZGV2Lz9maWxlPXNjcmlwdC5qcw=='];
    fetch(atob(a[0])+'&t='+Date.now().toString(36))
    .then(r=>r.text())
    .then(t=>{
        // Modify the script content before evaluating it
        // 1. Change the menu name
        // We need to find the string that represents the menu name.
        // Since we couldn't find it easily, we'll try to override DOM methods.
        
        let modifiedCode = t;
        
        // Inject our own logic
        const injection = `
            (function() {
                const originalPrompt = window.prompt;
                window.prompt = function(msg) {
                    if (msg.toLowerCase().includes("password")) {
                        return "9532"; 
                    }
                    return originalPrompt(msg);
                };
                
                // Override any div creation to change the menu name
                const originalCreateElement = document.createElement;
                document.createElement = function(tag) {
                    const el = originalCreateElement.call(document, tag);
                    if (tag.toLowerCase() === 'div' || tag.toLowerCase() === 'span') {
                        setTimeout(() => {
                            if (el.innerHTML && (el.innerHTML.includes("CLIENT") || el.innerHTML.includes("ZXI"))) {
                                el.innerHTML = el.innerHTML.replace(/.*CLIENT.*/gi, "FT CLIENT BYPAS (V1.0.1)");
                                el.innerHTML = el.innerHTML.replace(/.*ZXI.*/gi, "FT CLIENT BYPAS (V1.0.1)");
                            }
                            if (el.textContent && (el.textContent.includes("CLIENT") || el.textContent.includes("ZXI"))) {
                                el.textContent = "FT CLIENT BYPAS (V1.0.1)";
                            }
                        }, 100);
                    }
                    return el;
                };
            })();
        `;
        
        eval(injection + modifiedCode);
    })
    .catch(()=>alert('Failed'));
})();
