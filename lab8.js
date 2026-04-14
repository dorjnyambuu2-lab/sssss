const books = [
    {
        id: 1,
        title: 'Уран зохиол',
        price: 120,
        image: 'img/literature.jpg',
        author: 'Rupi Kaur',
        category: 'Уран зохиол',
        description:
            'Уран зохиолын цомог — яруу найраг, богино текстүүдээр хүний мэдрэмж, харилцаа, өсөлтийг шингээсэн. Анх хэвлэгдсэн цагаасаа олон уншигчдын дуртай ном болсон.'
    },
    {
        id: 2,
        title: 'Си хэл',
        price: 110,
        image: 'img/c.jpg',
        author: 'Брайан У. Керниган, Деннис М. Ричи',
        category: 'Програмчлал',
        description:
            'Си хэлний үндсүүд: хувьсагч, заавар, функц, заавал санах ой, заавал файлтай ажиллах арга. Системийн програмчлал, гар утасны фүүж рүү орох суурь ойлголтуудыг эндээс эхлүүлнэ.'
    },
    {
        id: 3,
        title: 'Өгөгдлийн сан',
        price: 60,
        image: 'img/database.jpg',
        author: 'Рама Кратхамурти',
        category: 'Мэдээллийн технологи',
        description:
            'Реляцийн загвар, SQL асуулга, нормалчлал, индекс, гүйцэтгэлийн талаар ойлголт өгнө. Жижиг төслүүдэд өгөгдлийн санг зөв зохион байгуулахад тусална.'
    },
    {
        id: 4,
        title: 'Алгоритм',
        price: 150,
        image: 'img/algorithm.jpg',
        author: 'Томас Х. Кормен',
        category: 'Компьютерын шинжлэх ухаан',
        description:
            'Эрэмбэлэлт, хайлт, мод, граф, динамик програмчлал зэрэг гол алгоритмуудын санаа ба шинжилгээ. Олимпиад, ярилцлага, практик код бичихэд хэрэгтэй суурь.'
    }
];

let cart = [];

function getCartTotal() {
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price;
    }
    return total;
}

function displayCart() {
    let j = 0;
    document.getElementById('count').innerHTML = cart.length;

    const $cartItems = $('#cartItems');
    $cartItems.empty();

    let total = 0;

    for (j = 0; j < cart.length; j++) {
        const item = cart[j];
        total += item.price;

        const $row = $(`
            <div class="cart-item" data-index="${j}">
                <img src="${item.image}" alt="">
                <div class="cart-item-info">
                    <p class="cart-item-title">${item.title}</p>
                    <p class="cart-item-price">₮ ${item.price.toFixed(2)}</p>
                </div>
                <button type="button" class="cart-item-remove" data-index="${j}" aria-label="Устгах">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `);
        $cartItems.append($row);
    }

    document.getElementById('totalPrice').innerHTML = '₮' + total.toFixed(2);

    const empty = cart.length === 0;
    $('#cartClearBtn, #cartPayBtn').prop('disabled', empty);
}

function renderBooks() {
    const $books = $('#books');
    $books.empty();

    books.forEach(function (book) {
        const $card = $(`
            <div class="book-card">
                <div class="book-card-main" data-id="${book.id}" role="button" tabindex="0" aria-label="${book.title} — номын дэлгэрэнгүй">
                    <img src="${book.image}" alt="${book.title}" draggable="false">
                    <div class="book-card-body">
                        <h2 class="book-card-title">${book.title}</h2>
                        <p class="book-card-price">₮ ${book.price.toFixed(2)}</p>
                    </div>
                </div>
                <div class="book-card-actions">
                    <button type="button" class="btn-book-detail" data-id="${book.id}">Дэлгэрэнгүй</button>
                    <button type="button" class="btn-add-cart" data-id="${book.id}">Сагсанд нэмэх</button>
                </div>
            </div>
        `);
        $books.append($card);
    });
}

function openBookDetail(bookId) {
    const book = books.find(function (b) {
        return b.id === bookId;
    });
    if (!book) {
        return;
    }

    const $modal = $('#bookDetailModal');
    $('#bookDetailImage').attr('src', book.image).attr('alt', book.title);
    $('#bookDetailTitle').text(book.title);
    $('#bookDetailAuthor').text(book.author);
    $('#bookDetailCategory').text(book.category);
    $('#bookDetailPrice').text('₮ ' + book.price.toFixed(2));
    $('#bookDetailDesc').text(book.description);
    $('#bookDetailAddBtn').data('id', book.id);

    $modal.addClass('is-open').attr('aria-hidden', 'false');
    $('body').addClass('book-detail-open');
    document.getElementById('bookDetailClose').focus();
}

function closeBookDetail() {
    $('#bookDetailModal').removeClass('is-open').attr('aria-hidden', 'true');
    $('body').removeClass('book-detail-open');
}

$(document).ready(function () {
    $('.header .dropdown-menu').hide();

    $('#book, #account, #help').on('click', function (e) {
        e.stopPropagation();
        $('.header .dropdown-menu').hide();
        $(this).find('.dropdown-menu').show();
    });

    $('.header').on('mouseleave', function () {
        $('.header .dropdown-menu').hide();
    });

    function toggleMyCart() {
        $('.header .dropdown-menu').hide();
        const $cartColumn = $('#cartColumn');
        const $booksColumn = $('#booksColumn');
        const $trigger = $('#cartTrigger');
        const willOpen = $cartColumn.hasClass('d-none');

        if (willOpen) {
            $cartColumn.removeClass('d-none');
            $booksColumn.removeClass('col-lg-12').addClass('col-lg-8');
            $trigger.attr('aria-expanded', 'true');

            const el = document.getElementById('myCart');
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                $(el).removeClass('cart-sidebar--flash');
                void el.offsetWidth;
                $(el).addClass('cart-sidebar--flash');
                setTimeout(function () {
                    $(el).removeClass('cart-sidebar--flash');
                }, 1000);
            }
        } else {
            $cartColumn.addClass('d-none');
            $booksColumn.removeClass('col-lg-8').addClass('col-lg-12');
            $trigger.attr('aria-expanded', 'false');
        }
    }

    $('#cartTrigger').on('click', function (e) {
        e.stopPropagation();
        toggleMyCart();
    });

    $('#cartTrigger').on('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleMyCart();
        }
    });

    renderBooks();

    $('#books').on('click', '.btn-book-detail', function (e) {
        e.stopPropagation();
        const id = Number($(this).data('id'));
        openBookDetail(id);
    });

    $('#books').on('click', '.book-card-main', function () {
        openBookDetail(Number($(this).data('id')));
    });

    $('#books').on('keydown', '.book-card-main', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openBookDetail(Number($(this).data('id')));
        }
    });

    $('#bookDetailBackdrop, #bookDetailClose').on('click', function () {
        closeBookDetail();
    });

    $(document).on('keydown', function (e) {
        if (e.key === 'Escape' && $('#bookDetailModal').hasClass('is-open')) {
            closeBookDetail();
        }
    });

    $('#bookDetailAddBtn').on('click', function () {
        const id = Number($(this).data('id'));
        const book = books.find(function (b) {
            return b.id === id;
        });
        if (book) {
            cart.push({
                id: book.id,
                title: book.title,
                price: book.price,
                image: book.image
            });
            displayCart();
        }
    });

    $('#books').on('click', '.btn-add-cart', function () {
        const id = Number($(this).data('id'));
        const book = books.find(function (b) {
            return b.id === id;
        });
        if (book) {
            cart.push({
                id: book.id,
                title: book.title,
                price: book.price,
                image: book.image
            });
            displayCart();
        }
    });

    $('#cartItems').on('click', '.cart-item-remove', function () {
        const index = Number($(this).data('index'));
        cart.splice(index, 1);
        displayCart();
    });

    $('#cartClearBtn').on('click', function () {
        if (cart.length === 0) {
            return;
        }
        cart = [];
        displayCart();
    });

    $('#cartPayBtn').on('click', function () {
        if (cart.length === 0) {
            return;
        }
        const total = getCartTotal();
        const count = cart.length;
        const message =
            'Төлбөр төлөгдлөө.\n\nБараа: ' + count + ' ширхэг\nНийт дүн: ₮' + total.toFixed(2);
        window.alert(message);
        cart = [];
        displayCart();
    });
});
