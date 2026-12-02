const reviewForm = document.getElementById('review-form');
const reviewGrid = document.querySelector('.review-grid');
const formNote = document.getElementById('form-note');
const REVIEW_KEY = 'phieengkhoai-reviews';

function renderReview(review, prepend) {
    const article = document.createElement('article');
    article.className = 'review';

    const stars = document.createElement('div');
    stars.className = 'review-stars';
    stars.setAttribute('aria-label', review.rating + ' trên 5 sao');
    stars.textContent = '★★★★★'.slice(0, review.rating) + '☆☆☆☆☆'.slice(0, 5 - review.rating);

    const text = document.createElement('p');
    text.className = 'review-text';
    text.textContent = '“' + review.text + '”';

    const author = document.createElement('p');
    author.className = 'review-author';
    author.textContent = review.name;
    const role = document.createElement('span');
    role.className = 'review-role';
    role.textContent = review.role;
    author.appendChild(role);

    article.appendChild(stars);
    article.appendChild(text);
    article.appendChild(author);
    if (prepend) {
        reviewGrid.prepend(article);
    } else {
        reviewGrid.appendChild(article);
    }
}

function getSavedReviews() {
    try {
        const saved = JSON.parse(localStorage.getItem(REVIEW_KEY) || '[]');
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

getSavedReviews().forEach(function (review) { renderReview(review, true); });

reviewForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const name = document.getElementById('rev-name').value.trim();
    const role = document.getElementById('rev-role').value;
    const ratingInput = reviewForm.querySelector('input[name="rating"]:checked');
    const text = document.getElementById('rev-text').value.trim();

    if (!name || !text || !ratingInput) {
        formNote.textContent = 'Vui lòng nhập họ tên, chọn số sao và viết nhận xét.';
        formNote.className = 'form-note error';
        return;
    }

    const review = {
        name: name,
        role: role,
        rating: Number(ratingInput.value),
        text: text,
        time: new Date().toISOString()
    };

    const saved = getSavedReviews();
    saved.push(review);
    try {
        localStorage.setItem(REVIEW_KEY, JSON.stringify(saved));
    } catch (error) {
        formNote.textContent = 'Không lưu được đánh giá trên trình duyệt này.';
        formNote.className = 'form-note error';
        return;
    }

    renderReview(review, true);
    reviewForm.reset();
    formNote.textContent = 'Cảm ơn bạn đã gửi đánh giá! Đánh giá được lưu trên trình duyệt của bạn.';
    formNote.className = 'form-note';
});
