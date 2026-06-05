const bodyHidden = () => {
    document.querySelector('body').style.overflow = 'hidden';
}

const bodyVisible = () => {
    document.querySelector('body').style.overflow = 'visible';
}

const phoneInp = document.querySelectorAll('input[type="tel"]');

if (phoneInp.length) {
    phoneInp.forEach(el => {
        IMask(el, {
            mask: '+{7}(000) 000-00-00',
        })
    });
}

const accordions = document.querySelectorAll('.accordion');

if (accordions.length) {
    accordions.forEach((item) => {
        const header = item.querySelector('.accordion-btn');
        const content = item.querySelector('.accordion-body__wrap');
    
        header.addEventListener('click', () => {
            item.classList.toggle('active');
            content.style.maxHeight = content.style.maxHeight ? null : content.scrollHeight + 'px';
        });
    });
}

const reviewSwp = new Swiper('.review-swp', {
    slidesPerView: 1,
    spaceBetween: 20,
    breakpoints: {
        850: {
            slidesPerView: 'auto',
            spaceBetween: 36,
        },
        500: {
            slidesPerView: 'auto',
            spaceBetween: 20,
        }
    },
    navigation: {
        nextEl: '.review .swp-next',
        prevEl: '.review .swp-prev',
    }
})