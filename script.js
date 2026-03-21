function calculate() {
    const select = document.getElementById('product');
    const calories = select.value;
    const productName = select.options[select.selectedIndex].text.split(' ')[0];
    
    document.getElementById('result').innerHTML = 
        `${productName}: ${calories} ккал на 100г`;
}
