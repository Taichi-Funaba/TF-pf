console.log("JavaScript読み込み成功！");

// HTMLにあるすべてのスライダーを取得
const sliders = document.querySelectorAll(".slider");

//スライダーを一つずつ処理する
sliders.forEach((slider) => {
    
    //それぞれのスライダー内の要素を取得
    const images = slider.querySelector(".slider-images");
    const prev = slider.querySelector(".prev");
    const next = slider.querySelector(".next");

    //そのスライダーに入っている画像の枚数を取得
    //画像一覧を取得
    const imageItems = images.querySelectorAll("img");
    //画像の枚数を取得
    const imageCount = imageItems.length;

    let currentIndex = 0;

    //現在の画像番号
    let autoPlay;

    //画像を切り替える関数
    function showSlider() {

        imageItems.forEach((img, index) => {

            //表示する画像にactiveをつける
            if (index === currentIndex) {
                img.classList.add("active");
            } else {
                img.classList.remove("active");
            }
            
        });
       

    }

    //次のimage
    function nextSlide() {
        currentIndex = (currentIndex + 1) % imageCount;
        showSlider();
    }

    //前のimage
    function prevSlide() {
        currentIndex = (currentIndex - 1 + imageCount) % imageCount;
        showSlider();
    }

    //自動再生を開始・リセットする
    function startAutoPlay() {
        clearInterval(autoPlay);
        autoPlay = setInterval(nextSlide, 5000);
    }

    //次へボタン
    next.addEventListener("click", () => {
        nextSlide();
        startAutoPlay();
    });

    //前へボタン
    prev.addEventListener("click", () => {
        prevSlide();
        startAutoPlay();
    });

    //最初の画像を表示
    showSlider();

    //自動再生開始
    startAutoPlay();
});