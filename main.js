
let all = document.querySelector('.all')

function createCourse(el) {
    return `
        <div class="parent">
            <img src="${el.image}" alt="${el.text}" class="flower">
            <h1>${el.text}</h1>
        </div> `
    
}

function renderCourse(pro) {
    let items = pro.map(el => createCourse(el))
    all.innerHTML = items.join('')
}

renderCourse(allData)