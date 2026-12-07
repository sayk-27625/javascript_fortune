// JavaScript
console.log('Hello world!');

const drawButton = document.querySelector('#drawButton');
const resultDisplay = document.querySelector('#resultDisplay');

// ボタンがクリックされたら、動作させる
drawButton.addEventListener('click', () => {
    // 0から1未満のランダムな数字を生成する
    const randomNumber = Math.random();
    console.log(randomNumber); // コンソールに表示（確認用）
  resultDisplay.textContent = '大吉';

  document.body.classList.remove('おひつじ座', 'おうし座', 'ふたご座','かに座','しし座','おとめ座','さそり座','みずがめ座','てんびん座','いて座','うお座','やぎ座');

      // 0.3 未満だったら
    if (randomNumber < 0.1) {
        resultDisplay.textContent = '牡羊座';
        document.body.classList.add('おひつじ座');
    // 0.8 未満だったら
    } else if (randomNumber < 0.2) {
        resultDisplay.textContent = '牡牛座';
        document.body.classList.add('おうし座');

    } else if (randomNumber < 0.3) {
        resultDisplay.textContent = '双子座';
        document.body.classList.add('ふたご座');

    } else if (randomNumber < 0.4) {
        resultDisplay.textContent = '蟹座';
        document.body.classList.add('かに座');

    } else if (randomNumber < 0.45) {
        resultDisplay.textContent = '獅子座';
        document.body.classList.add('しし座');
        
    } else if (randomNumber < 0.5) {
        resultDisplay.textContent = '乙女座';
        document.body.classList.add('おとめ座');
        
    } else if (randomNumber < 0.55) {
        resultDisplay.textContent = '蠍座';
        document.body.classList.add('さそり座');

    } else if (randomNumber < 0.6) {
        resultDisplay.textContent = '水瓶座';
        document.body.classList.add('みずがめ座');

     } else if (randomNumber < 0.7) {
        resultDisplay.textContent = '天秤座';
        document.body.classList.add('てんびん座');

     } else if (randomNumber < 0.8) {
        resultDisplay.textContent = '射手座';
        document.body.classList.add('いて座');

    } else if (randomNumber < 0.9) {
        resultDisplay.textContent = '魚座';
        document.body.classList.add('うお座');

    // どちらでもない場合
    } else {
        resultDisplay.textContent = '山羊座';
        document.body.classList.add('やぎ座');
    }
});