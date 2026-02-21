const commentReviewsFunc = function () {
  const commentStars = document.querySelectorAll(
    ".comment-form-rating .star-1",
  );
  commentStars.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      commentStars.forEach((item) => {
        item.classList.remove("active");
      });
      item.classList.add("active");
    });
  });
};
function renderStarsFunc(rating) {
  let starsHTML = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      starsHTML += `<li><i class="bi bi-star-fill"></i></li>`;
    } else {
      starsHTML += `<li><i class="bi bi-star"></i></li>`;
    }
  }
  return starsHTML;
}

const addNewCommentFunc = () => {
  let comments = [];
  let currentRating = 0;
  const commentStars = document.querySelectorAll(
    ".comment-form-rating .star-1",
  );
  commentStars.forEach((star, index) => {
    star.addEventListener("click", () => {
      currentRating = index + 1; // rating is 1-based
    });
  });

  let commentText = document.getElementById("comment-text");
  let commentName = document.getElementById("comment-name");
  let commentBtn = document.querySelector(".form-submit input");
  let commentList = document.querySelector(".comment-list");
  let commentAreaText = "";
  let commentNameText = "";

  commentText.addEventListener("input", (e) => {
    commentAreaText = e.target.value;
  });

  commentName.addEventListener("input", (e) => {
    commentNameText = e.target.value;
  });

  function addComment(e) {
    e.preventDefault();
    comments.push({
      text: commentAreaText,
      name: commentNameText,
      rating: currentRating,
    });
    let result = "";
    comments.forEach((item) => {
      result += `<li class="comment-item">
                      <div class="comment-avatar">
                        <img src="images/avatars/avatar1.jpg" alt="" />
                      </div>
                      <div class="comment-text">
                        <ul class="comment-star">
                         ${renderStarsFunc(item.rating)}
                        </ul>
                        <div class="comment-meta">
                          <strong>${item.name}</strong>
                          <span>-</span>
                          <time>${new Date().toLocaleDateString()}</time>
                        </div>
                        <div class="comment-description">
                          <p>
                           ${item.text}
                          </p>
                        </div>
                      </div>
                    </li>
            `;
    });
    commentList.innerHTML = result;
    commentText.value = "";
    commentName.value = "";
  }
  commentBtn.addEventListener("click", addComment);
};

function commentsFunc() {
  commentReviewsFunc();
  renderStarsFunc();
  addNewCommentFunc();
}
export default commentsFunc();
