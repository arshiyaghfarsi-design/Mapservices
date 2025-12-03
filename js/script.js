const packageElem = document.querySelectorAll('.package')
const wrapperElem = document.querySelector('.wrapper')
const packagesElem = document.querySelector('.packages')
const packageBtn = document.querySelector('.package__btn')
const btnWrapper = document.querySelector('.buttons__wrrapper')

const packages = [
    { id: 1, title: 'پکیج پایه', price: '۳ میلیون تومان', items: ['ثبت دقیق موقعیت کسب‌وکار روی Google Maps', 'وارد کردن شماره تماس و آدرس کامل', 'تعیین دسته‌بندی صحیح', 'افزودن ساعت کاری', 'ثبت تصاویر اولیه (۲–۳ عکس)', 'ایجاد پروفایل اولیه Google Business'] },
    { id: 2, title: 'پکیج استاندارد', price: '۴ میلیون تومان', items: ['تمام موارد پکیج «پایه»', 'عکس‌برداری حرفه‌ای(داخل و بیرون مغازه) – ۶ تا ۱۰ عکس', 'نوشتن توضیحات حرفه‌ای', 'افزودن لینک شبکه‌های اجتماعی و وب‌سایت', 'ساخت QR Code برای لوکیشن', 'بهینه‌سازی اولیه پروفایل برای رتبه بهتر', '۲ پست (Update) درGoogle Maps',] },
    { id: 3, title: 'پکیج حرفه ای', price: '۱۰ میلیون تومان', items: ['تمام موارد پکیج «استاندارد»', 'ایجاد منوی دیجیتال یا لیست خدمات داخل پروفایل', 'بارگذاری ۱۵+ عکس حرفه‌ای', 'ثبت Video کوتاه (در صورت نیاز)', 'تکمیل ۱۰۰٪ بخش‌هایGoogle Business', 'مدیریت نظرات اولیه (پاسخ‌گویی به ۱۰ نظر اول)', 'تنظیم ساعات کاری ویژه / تعطیلات', '۴ پست (Update) در صفحه Google Maps',] },
    { id: 4, title: 'پکیج VIP', price: '۱۲ میلیون تومان', items: ['مدیریت کامل پروفایل Google Maps', 'آپلود ماهانه ۱۰–۲۰ عکس جدید', 'ثبت ۴ تا ۸ پست جدید', 'بهینه‌سازی کلمات کلیدی و دسته‌بندی', 'پاسخ‌گویی به تمام نظرات مثبت و منفی', 'اصلاح اطلاعات در صورت تغییر (ساعات، تلفن، آدرس و…)', 'گزارش ماهانه از بازدید، کلیک و تماس‌ها'] },
    { id: 5, title: 'پکیج ماهانه', price: '...' }
]

const svgIcon = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>'
]

packageElem.forEach(function (pack) {

    pack.addEventListener('click', function () {

        let findPackage = packages.find(function (item) {
            return item.id == pack.id
        })

        wrapperElem.innerHTML = ''
        packagesElem.style.opacity = 0
        packageBtn.style.opacity = 1

        wrapperElem.insertAdjacentHTML('beforeend', `
            <div class="packages__content" style="opacity: 1;">
                <h2 class="packages__title">${findPackage.title}</h2>
                <ul class="packages__list"></ul>
                <h3 class="packages__price">${findPackage.price}</h3>
            </div>
        `)

        const ul = document.querySelector('.packages__list')

        if (findPackage.items) {
            findPackage.items.forEach(text => {
                let li = document.createElement('li')
                li.classList.add('packages__item')
                li.textContent = text
                li.insertAdjacentHTML('afterbegin', `<div class="icon_wrapper">
                                    <svg class="packages__icon" xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 640 640">
                                        <path
                                            d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z" />
                                    </svg>
                                </div>`)
                ul.appendChild(li)
            })
        }
        btnWrapper.classList.add('active')
    })

    packageBtn.addEventListener('click', function () {
        wrapperElem.innerHTML = ''
        packagesElem.style.opacity = 1
        packageBtn.style.opacity = 0
        btnWrapper.classList.remove('active')
    })
})
