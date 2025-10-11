const regEx = /:(.*?):/g
const string = ":blush:"
const e = document.getElementById("yea")

async function replaceAsync(str, regex, asyncFunction) {
    const promises = []
    str.replace(regex, (full, ...args) => {
        promises.push(asyncFunction(full, ...args))
        return full;
    })
    const data = await Promise.all(promises)
    return str.replace(regex, ()=> data.shift())
}

async function fetchBlobmoji(substring, match, count) {
    console.log("blobbing", match)
    return fetch(`./media/blobmoji/${match}.svg`)
    .then((response) => response.text())
    .then((svg) => {
        console.log('the svg is', svg)
        return svg;
    } )
    .catch (()=>{
        return "Nope"
    })
}


document.getElementById("ya").addEventListener("input", async (event)=>{
    console.log('hi', event.target.innerText)
    e.innerHTML = await replaceAsync(event.target.value, regEx, fetchBlobmoji)
})