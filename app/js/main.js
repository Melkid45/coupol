let hero = document.querySelector('#hero-carousel')
let review = document.querySelector('#review-carousel')
let reviews = document.querySelector('#reviews-carousel')
let catalog = document.querySelector('#catalog-carousel')
let blog = document.querySelector('#blog-carousel')


if (hero) {
    new Splide(hero, {
        perPage: 1,
        pagination: false,
        perMove: 1
    }).mount()
}
if (review) {
    new Splide(review, {
        perPage: 4,
        pagination: false,
        perMove: 1,
        type: 'loop',
        gap: 24,
        breakpoints : {
            780: {
                perPage: 1
            }
        }
    }).mount()
}
if (reviews) {
    new Splide(reviews, {
        perPage: 4,
        pagination: false,
        perMove: 1,
        type: 'loop',
        gap: 24,
        breakpoints : {
            780: {
                perPage: 1
            }
        }
    }).mount()
}
if (blog) {
    new Splide(blog, {
        perPage: 4,
        pagination: false,
        perMove: 1,
        type: 'loop',
        gap: 24,
        breakpoints : {
            780: {
                perPage: 1
            }
        }
    }).mount()
}
if (catalog) {
    new Splide(catalog, {
        perPage: 2,
        pagination: false,
        perMove: 1,
        type: 'loop',
        gap: 32,
        breakpoints: {
            780: {
                gap: '14rem'
            }
        }
    }).mount()
}


const modalOrder = document.querySelector('.order__modal')
const closeModal = document.querySelector('.close-order')
const productNameField = document.querySelector('#product-name')
const valueField = document.querySelector('#value-field')
const catalogCards = document.querySelectorAll('.catalog-item-bot')
const blogModal = document.querySelector('.blog__modal')
const closeBlogModalBtn = document.querySelector('.close-blog')
const blogModalImage = document.querySelector('#blog-modal-image')
const blogModalTitle = document.querySelector('#blog-modal-title')
const blogModalContent = document.querySelector('#blog-modal-content')
const blogCards = document.querySelectorAll('.blog-item')

const normalizeText = (text) => text.replace(/\s+/g, ' ').trim()

const getSelectedValue = (button) => {
    const value = button.querySelector('span')?.textContent || ''
    return normalizeText(value)
}

const toggleOrderModal = (isOpen) => {
    if (!modalOrder) return

    if (window.jQuery) {
        if (isOpen) {
            window.jQuery('.order__modal').fadeIn(300)
        } else {
            window.jQuery('.order__modal').fadeOut(300)
        }
    } else {
        modalOrder.style.display = isOpen ? 'block' : 'none'
    }

    document.body.classList.toggle('hidden', isOpen)
}

const closeOrderModal = () => {
    toggleOrderModal(false)
}

const toggleBlogModal = (isOpen) => {
    if (!blogModal) return

    if (window.jQuery) {
        if (isOpen) {
            window.jQuery('.blog__modal').fadeIn(300)
        } else {
            window.jQuery('.blog__modal').fadeOut(300)
        }
    } else {
        blogModal.style.display = isOpen ? 'block' : 'none'
    }

    document.body.classList.toggle('hidden', isOpen)
}

const closeBlogModal = () => {
    toggleBlogModal(false)
}

const applyCatalogSelection = (card, button) => {
    const options = card.querySelectorAll('.catalog-choose-items button')
    const chooseText = card.querySelector('.choose-title p')
    const orderBtn = card.querySelector('.order-button')
    const selectedValue = getSelectedValue(button)

    options.forEach((item) => item.classList.remove('choose'))
    button.classList.add('choose')

    if (chooseText) {
        chooseText.textContent = selectedValue || 'Выбран'
        chooseText.classList.add('choose')
        chooseText.classList.remove('error')
    }

    if (orderBtn) {
        orderBtn.removeAttribute('disabled')
        orderBtn.dataset.selectedValue = selectedValue
    }
}

catalogCards.forEach((card) => {
    const options = card.querySelectorAll('.catalog-choose-items button')
    const chooseText = card.querySelector('.choose-title p')
    const orderBtn = card.querySelector('.order-button')
    const productName = card.querySelector('.catalog-text h3')?.textContent || ''
    const preselectedOption = card.querySelector('.catalog-choose-items button.choose')

    if (preselectedOption) {
        applyCatalogSelection(card, preselectedOption)
    } else if (orderBtn) {
        orderBtn.setAttribute('disabled', 'disabled')
    }

    options.forEach((button) => {
        button.addEventListener('click', function () {
            applyCatalogSelection(card, button)
        })
    })

    if (!orderBtn) return

    orderBtn.addEventListener('click', function (e) {
        if (orderBtn.hasAttribute('disabled')) {
            e.preventDefault()
            if (chooseText) {
                chooseText.classList.add('error')
            }
            return
        }

        const selectedValue = orderBtn.dataset.selectedValue || ''
        if (!selectedValue) {
            e.preventDefault()
            if (chooseText) {
                chooseText.classList.add('error')
            }
            return
        }

        if (productNameField) {
            productNameField.value = normalizeText(productName)
        }
        if (valueField) {
            valueField.value = selectedValue
        }

        toggleOrderModal(true)
    })
})



let faqTabs = document.querySelectorAll('.faq-tabs button')
let faqBlocks = document.querySelectorAll('.faq__block')

const closeFaqItem = (item) => {
    const content = item.querySelector('.faq-item-bot')
    if (!content) return

    item.classList.remove('current')
    content.style.maxHeight = '0px'
}

const openFaqItem = (item) => {
    const content = item.querySelector('.faq-item-bot')
    if (!content) return

    item.classList.add('current')
    content.style.maxHeight = `${content.scrollHeight}px`
}

const initFaqAccordion = (block) => {
    if (!block) return

    const items = block.querySelectorAll('.faq__block-item')
    items.forEach((item) => {
        const trigger = item
        if (!trigger) return

        closeFaqItem(item)

        trigger.addEventListener('click', function () {
            const isOpen = item.classList.contains('current')
            items.forEach((el) => closeFaqItem(el))

            if (!isOpen) {
                openFaqItem(item)
            }
        })
    })
}

faqBlocks.forEach((block) => initFaqAccordion(block))

faqTabs.forEach((tab, index) => {
    tab.addEventListener('click', function(e){
        faqTabs.forEach(e => {e.classList.remove('current')})
        tab.classList.add('current')
        faqBlocks.forEach((el,i) => {
            if (i == index) {
                el.classList.add('current')
            }else{
                el.classList.remove('current')
            }

            el.querySelectorAll('.faq__block-item').forEach((item) => closeFaqItem(item))
        })
    })
})


if (closeModal) {
    closeModal.addEventListener('click', closeOrderModal)
}

if (modalOrder) {
    modalOrder.addEventListener('click', function (e) {
        if (e.target === modalOrder) {
            closeOrderModal()
        }
    })
}

blogCards.forEach((card) => {
    const openTrigger = card.querySelector('.blog-item-action a')
    if (!openTrigger) return

    openTrigger.addEventListener('click', function (e) {
        e.preventDefault()

        const imageSrc = card.querySelector('img')?.getAttribute('src') || ''
        const imageAlt = card.querySelector('img')?.getAttribute('alt') || ''
        const title = normalizeText(card.querySelector('.blog-item-text h3')?.textContent || '')
        const previewText = normalizeText(card.querySelector('.blog-item-text p')?.textContent || '')
        const fullText = card.dataset.fullText || previewText

        if (blogModalImage) {
            blogModalImage.setAttribute('src', imageSrc)
            blogModalImage.setAttribute('alt', imageAlt || title)
        }
        if (blogModalTitle) {
            blogModalTitle.textContent = title
        }
        if (blogModalContent) {
            blogModalContent.textContent = fullText
        }

        toggleBlogModal(true)
    })
})

if (closeBlogModalBtn) {
    closeBlogModalBtn.addEventListener('click', closeBlogModal)
}

if (blogModal) {
    blogModal.addEventListener('click', function (e) {
        if (e.target === blogModal) {
            closeBlogModal()
        }
    })
}

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        closeOrderModal()
        closeBlogModal()
    }
})


const orderForm = document.querySelector('.order__modal-frame')

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
const getPhoneDigits = (phone) => phone.replace(/\D/g, '')

const setFieldError = (input) => {
    if (!input) return
    input.style.border = '1px solid #E02727'
}

const clearFieldError = (input) => {
    if (!input) return
    input.style.border = ''
}

const validateOrderField = (input) => {
    if (!input) return true

    const fieldName = input.name
    const value = normalizeText(input.value || '')

    if (fieldName === 'product-name' || fieldName === 'value-field') {
        if (!value) {
            setFieldError(input)
            return false
        }
        clearFieldError(input)
        return true
    }

    if (fieldName === 'name') {
        if (value.length < 2) {
            setFieldError(input)
            return false
        }
        clearFieldError(input)
        return true
    }

    if (fieldName === 'phone') {
        const digits = getPhoneDigits(value)
        if (digits.length < 11) {
            setFieldError(input)
            return false
        }
        clearFieldError(input)
        return true
    }

    if (fieldName === 'email') {
        if (!isValidEmail(value)) {
            setFieldError(input)
            return false
        }
        clearFieldError(input)
        return true
    }

    return true
}

const validateRequestField = (input) => {
    if (!input) return true

    const fieldName = input.name
    const value = normalizeText(input.value || '')

    if (fieldName === 'name') {
        if (value.length < 2) {
            setFieldError(input)
            return false
        }
        clearFieldError(input)
        return true
    }

    if (fieldName === 'phone') {
        const digits = getPhoneDigits(value)
        if (digits.length < 11) {
            setFieldError(input)
            return false
        }
        clearFieldError(input)
        return true
    }

    if (fieldName === 'email') {
        if (!isValidEmail(value)) {
            setFieldError(input)
            return false
        }
        clearFieldError(input)
        return true
    }

    return true
}

if (orderForm) {
    const orderInputs = orderForm.querySelectorAll('input')
    const phoneInput = orderForm.querySelector('input[name="phone"]')

    if (phoneInput) {
        phoneInput.addEventListener('input', function () {
            phoneInput.value = phoneInput.value.replace(/[^\d+\s()-]/g, '')
        })
    }

    orderInputs.forEach((input) => {
        input.addEventListener('input', function () {
            validateOrderField(input)
        })

        input.addEventListener('blur', function () {
            validateOrderField(input)
        })
    })

    orderForm.addEventListener('submit', function (e) {
        let firstInvalidField = null

        orderInputs.forEach((input) => {
            const isValid = validateOrderField(input)
            if (!isValid && !firstInvalidField) {
                firstInvalidField = input
            }
        })

        if (firstInvalidField) {
            e.preventDefault()
            firstInvalidField.focus()
        }
    })
}

const requestForm = document.querySelector('.request-form')

if (requestForm) {
    const requestInputs = requestForm.querySelectorAll('input[name="name"], input[name="phone"], input[name="email"]')
    const requestPhoneInput = requestForm.querySelector('input[name="phone"]')

    if (requestPhoneInput) {
        requestPhoneInput.addEventListener('input', function () {
            requestPhoneInput.value = requestPhoneInput.value.replace(/[^\d+\s()-]/g, '')
        })
    }

    requestInputs.forEach((input) => {
        input.addEventListener('input', function () {
            validateRequestField(input)
        })

        input.addEventListener('blur', function () {
            validateRequestField(input)
        })
    })

    requestForm.addEventListener('submit', function (e) {
        let firstInvalidField = null

        requestInputs.forEach((input) => {
            const isValid = validateRequestField(input)
            if (!isValid && !firstInvalidField) {
                firstInvalidField = input
            }
        })

        if (firstInvalidField) {
            e.preventDefault()
            firstInvalidField.focus()
        }
    })
}



let burger = document.querySelector('.header_burger')
let menuMobile = document.querySelector('.header__mobile')
let mobileLinks = document.querySelectorAll('.mobile-menu li')
burger.addEventListener('click', function(e){
    burger.classList.toggle('active')
    if (burger.classList.contains('active')){
        $('.header__mobile').fadeIn(300)
        $('body').addClass('hidden')
    }else{
        $('.header__mobile').fadeOut(300)
        $('body').removeClass('hidden')
    }
})
mobileLinks.forEach((link) => {
    link.addEventListener('click', function(){
        burger.classList.remove('active')
        $('.header__mobile').fadeOut(300)
        $('body').removeClass('hidden')
    })
})