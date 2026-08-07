function debounce(cb, delay = 1000, immediate = false) {
    let timeout;
    return (...args) => {
        if (immediate) {
            const callNow = !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                timeout = null;
            }, delay);
            if (callNow) {
                cb(...args);
            }
        } else {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                cb(...args);
            }, delay);
        }
    };
}

const normalInput = document.getElementById("normalInput")
const normalText = document.getElementById("default")
const normalCount = document.getElementById("normalCount");
let normalCalls = 0;
normalInput.addEventListener("input", (e) => {
    normalCalls++;
    normalCount.textContent = normalCalls;
    normalText.textContent = e.target.value;
});
// debounce
const debouncedInput = document.getElementById("debouncedInput")
const debounceText = document.getElementById("debounce")
const debounceCount = document.getElementById("debounceCount");

debouncedInput.addEventListener("input",(e)=>{
    debouncedUpdate(e.target.value)
})
let debounceCalls = 0;
const debouncedUpdate = debounce((text) => {
    debounceCalls++;
    debounceCount.textContent = debounceCalls;
    debounceText.textContent = text;
});
