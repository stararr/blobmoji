// Options for the observer (which mutations to observe)
const config = { childList: true, subtree: true };

// Callback function to execute when mutations are observed
const callback = (mutationList, observer) => {
    mutationList.forEach((mutation)=>{
        if (mutation.type!="childList") {return;}
        mutation.addedNodes.forEach((node)=>{
            if (node.nodeName!="SPAN") {return;}
            const blobmoji = node.className
                fetch(`./media/blobmoji/${blobmoji}.svg`)
                .then((response) => response.text())
                .then((svg) => {
                    node.outerHTML = svg;
                } )
        })
    })
};

// Create an observer instance linked to the callback function
const observer = new MutationObserver(callback);

// Start observing the target node for configured mutations
observer.observe(document, config);
console.log('hi')
