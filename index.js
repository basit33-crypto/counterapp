let count = 0
let prevEntries = ""
function increment() {
    count = count + 1
    document.getElementById("count-el").innerText = count
}

function save() {
    prevEntries =count + ","
    document.getElementById("prev-Entries").textContent += prevEntries
    count=0
    document.getElementById("count-el").innerText = count
}
