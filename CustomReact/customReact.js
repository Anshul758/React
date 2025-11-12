function customRenderer(reactElement,container) {

    const domElement = document.createElement(reactElement.type);
    domElement.innerHTML = reactElement.children;

    // set properties
    for(const prop in reactElement.props) {
        if(prop === 'children') continue;
        domElement.setAttribute(prop,reactElement.props[prop]);
    }
    container.appendChild(domElement);
    // container.appendChild(domElement);
}

const reactElement = {
    type: 'a',
    props: {
        href: "https://google.com",
        target: '_blank'
    },
    children: "chai aur react"
};

const mainContainer = document.querySelector("#root");

customRenderer(reactElement, mainContainer)