const buyNow = document.querySelector('.buynow');
const delivery = document.getElementsByClassName('delivery')[0];
const loadingText = document.getElementsByClassName('loading-text')[0];

buyNow.addEventListener('click', function () {
    delivery.classList.add('active');

    loadingText.innerHTML = '0%';
    var percentage = 0;
    loadingText.innerHTML = '$(percentage)%';

    const interval = setInterval(()=> {
        percentage += 2;
        loadingText.innerHtml = '${percentage}%';
        if(percentage >=100){
            clearInterval(interval);
            loadingText.innerHTML = 'delivered';

        }
    }, 100);

});
