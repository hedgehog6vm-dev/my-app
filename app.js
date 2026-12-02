// ボタンと音声ファイルの対応表
const audiolist_hawk = [
  { label: "ちん毛", file: "sounds/hawk/hawk1_ちん毛.mp3"},
  { label: "だめだ", file: "sounds/hawk/hawk2_だめだ.mp3"},
  { label: "トムハンクスだよ！", file: "sounds/hawk/hawk3_トムハンクス.mp3"},
  { label: "ｵﾔﾌﾞﾝｶﾞﾀﾞﾏｯﾀｲﾅｲﾖ", file: "sounds/hawk/hawk4_親分.mp3"},
  { label: "ｱｲｶﾜﾗｽﾞﾋﾖｯｺﾀﾞﾅ", file: "sounds/hawk/hawk5_ひよっこ.mp3"},
  { label: "あぁん？", file: "sounds/hawk/hawk6_あぁん？.mp3"},
  { label: "ちん毛 単品", file: "sounds/hawk/hawk7_ちん毛2.mp3"},
  { label: "具だろぉ！", file: "sounds/hawk/hawk8_具だろ！.mp3"},
  { label: "ｺﾚﾃﾞﾊﾟﾝﾃﾞﾓｶｯﾃ", file: "sounds/hawk/hawk9_パンでも買って.mp3"},
  { label: "ノーガンズ", file: "sounds/hawk/hawk10_ノーガンズ.mp3"},
  { label: "誕生日大塚明夫", file: "sounds/hawk/hawk11_誕生日大塚明夫.mp3"},
  { label: "誕生日田中邦衛", file: "sounds/hawk/hawk12_誕生日田中邦衛.mp3"},
  { label: "肩が痛くってよォ", file: "sounds/hawk/hawk13_肩が痛くってよォ.mp3"},
  { label: "あそぉ", file: "sounds/hawk/hawk14_あそぉ.mp3"},
  { label: "フワフワのエケチャン", file: "sounds/hawk/hawk15_フワフワのエケチャン.mp3"},
  { label: "ヨロシク", file: "sounds/hawk/hawk16_ヨロシク.mp3"},
  { label: "モチモチ", file: "sounds/hawk/hawk17_モチモチ.mp3"},
  { label: "チイチャキ命", file: "sounds/hawk/hawk18_チイチャキ命.mp3"},
  { label: "ヨロシク2", file: "sounds/hawk/hawk19_ヨロシク2.mp3"},
  { label: "アパルトマン", file: "sounds/hawk/hawk20_アパルトマン.mp3"},
  { label: "バイオハザード", file: "sounds/hawk/hawk21_バイオハザード.mp3"},
  { label: "ｲﾔｱｧｧ", file: "sounds/hawk/hawk22_ｲﾔｱｧｧ.mp3"},
  { label: "観に行きなさいよ！", file: "sounds/hawk/hawk23_観に行きなさいよ！.mp3"},
  { label: "オスカーおじさんです", file: "sounds/hawk/hawk24_オスカーおじさんです.mp3"},
  { label: "たばこしか持ってねえよ！", file: "sounds/hawk/hawk25_たばこしか持ってねえよ！.mp3"},
  { label: "英語わかんねんだよ！", file: "sounds/hawk/hawk26_英語わかんねんだよ！.mp3"},
  { label: "ｺﾝﾅﾝﾃﾞﾏｼﾀｹﾄﾞｫ", file: "sounds/hawk/hawk27_ｺﾝﾅﾝﾃﾞﾏｼﾀｹﾄﾞｫ.mp3"},
  { label: "Fuck you asshole", file: "sounds/hawk/hawk28_Fuck you asshole.mp3"},
  { label: "恋愛映画はわしが育てた", file: "sounds/hawk/hawk29_恋愛映画はわしが育てた.mp3"},
  { label: "ヒー", file: "sounds/hawk/hawk30_ヒー.mp3"},
  { label: "嫌なものー", file: "sounds/hawk/hawk31_嫌なものー.mp3"},
  { label: "ちゅみみーん", file: "sounds/hawk/hawk32_ちゅみみーん.mp3"},
  { label: "アラビアのロレンスとかさ", file: "sounds/hawk/hawk33_アラビアのロレンスとかさ.mp3"},
  { label: "そういうやつよ", file: "sounds/hawk/hawk34_そういうやつよ.mp3"},
  { label: "ﾁｭﾐﾐ〜ﾝ", file: "sounds/hawk/hawk35_ﾁｭﾐﾐ〜ﾝ.mp3"},
  { label: "デケーッ", file: "sounds/hawk/hawk36_デケーッ.mp3"},
  { label: "ここは一体どこなんだ？", file: "sounds/hawk/hawk37_ここは一体どこなんだ？.mp3"},
  { label: "わしの若いころ", file: "sounds/hawk/hawk38_わしの若いころ.mp3"},
  { label: "私の秘密を知りたい？", file: "sounds/hawk/hawk39_私の秘密を知りたい？.mp3"},
  { label: "これが本当の黒", file: "sounds/hawk/hawk40_これが本当の黒.mp3"},
  { label: "X-MEN フューチャー&パスト", file: "sounds/hawk/hawk41_X-MEN フューチャー&パスト.mp3"},
  { label: "ちぽんこマンさん", file: "sounds/hawk/hawk42_ちぽんこマンさん.mp3"},
  { label: "ヨクナイッ！", file: "sounds/hawk/hawk43_ヨクナイッ！.mp3"},
  { label: "ヨクナイッ！ 単品", file: "sounds/hawk/hawk44_ヨクナイッ！ 単品.mp3"},
  { label: "良く生きる", file: "sounds/hawk/hawk45_良く生きる.mp3"},
  { label: "イイハナシダナー", file: "sounds/hawk/hawk46_イイハナシダナー.mp3"},
  { label: "形変えてしまうゾ", file: "sounds/hawk/hawk47_形変えてしまうゾ.mp3"}
];

const audiolist_garth = [
  { label: "地獄へ行こか", file: "sounds/garth/garth1_地獄へ行こか.mp3"},
  { label: "エケチャン", file: "sounds/garth/garth3_エケチャン.mp3"},
  { label: "違うだろ", file: "sounds/garth/garth4_違うだろ.mp3"},
  { label: "ウケすぎや", file: "sounds/garth/garth2_ウケすぎや.mp3"},
  { label: "逆張りだろ", file: "sounds/garth/garth5_逆張りだろ.mp3"},
  { label: "老害バンザイみたいな話だからね", file: "sounds/garth/garth6_老害バンザイみたいな話だからね.mp3"},
  { label: "でっけーな", file: "sounds/garth/garth7_でっけーな.mp3"},
  { label: "ちょっと待てよ", file: "sounds/garth/garth8_ちょっと待てよ.mp3"},
  { label: "それ…楽しいんだ？", file: "sounds/garth/garth9_それ…楽しいんだ？.mp3"},
  { label: "頭の悪い…笑", file: "sounds/garth/garth10_頭の悪い…笑.mp3"}
];

const audiolist_yoshiki = [
  { label: "断捨離", file: "sounds/yoshiki/yoshiki1_断捨離.mp3"},
  { label: "元気出しなよ", file: "sounds/yoshiki/yoshiki2_元気出しなよ.mp3"},
  { label: "具材ヴィエ・ドラン", file: "sounds/yoshiki/yoshiki3_具材ヴィエ・ドラン.mp3"},
  { label: "元気出していこうよ", file: "sounds/yoshiki/yoshiki4_元気出していこうよ.mp3"},
  { label: "ミニラ", file: "sounds/yoshiki/yoshiki5_ミニラ.mp3"},
  { label: "ｳﾙｻｰｲ", file: "sounds/yoshiki/yoshiki6_ｳﾙｻｰｲ.mp3"},
  { label: "カニじゃん", file: "sounds/yoshiki/yoshiki7_カニじゃん.mp3"},
  { label: "三頭筋の厚さに詳しい男", file: "sounds/yoshiki/yoshiki8_三頭筋の厚さに詳しい男.mp3"},
  { label: "ｧごめんねぇ", file: "sounds/yoshiki/yoshiki9_ｧごめんねぇ.mp3"},
  { label: "くだらねー", file: "sounds/yoshiki/yoshiki10_くだらねー.mp3"},
  { label: "お前なんか死ね！", file: "sounds/yoshiki/yoshiki11_お前なんか死ね！.mp3"}
];

const audiolist_uta = [
  { label: "コノヤロー1", file: "sounds/uta/uta1_コノヤロー1.mp3"},
  { label: "コノヤロー2", file: "sounds/uta/uta2_コノヤロー2.mp3"},
  { label: "ギャクターイ", file: "sounds/uta/uta3_虐待.mp3"},
  { label: "誰も言ってねぇだろ！", file: "sounds/uta/uta4_ブス.mp3"},
  { label: "子供みたいなこと言わないでよ", file: "sounds/uta/uta5_子供みたいなこと言わないでよ.mp3"},
  { label: "ろ、老害…笑", file: "sounds/uta/uta6_ろ、老害…笑.mp3"},
  { label: "出ました駄作！", file: "sounds/uta/uta7_出ました駄作！.mp3"},
  { label: "ヤマト、サイコー！", file: "sounds/uta/uta8_ヤマト、サイコー！.mp3"},
  { label: "アラ○・○ックマン", file: "sounds/uta/uta9_ア○ン・○ックマン.mp3"}
];

// ガチャ用画像ファイルの対応表
const imagelist_hawk = [
  { label: "hawk_1", file: "images/hawk/hawk_1.jpg"},
  { label: "hawk_2", file: "images/hawk/hawk_2.jpg"},
  { label: "hawk_3", file: "images/hawk/hawk_3.jpg"},
  { label: "hawk_4", file: "images/hawk/hawk_4.jpg"},
  { label: "hawk_5", file: "images/hawk/hawk_5.jpg"},
  { label: "hawk_6", file: "images/hawk/hawk_6.jpg"},
  { label: "hawk_7", file: "images/hawk/hawk_7.jpg"}
];

const imagelist_garth = [
  { label: "garth_1", file: "images/garth/garth_1.jpg"},
  { label: "garth_2", file: "images/garth/garth_2.jpg"},
  { label: "garth_3", file: "images/garth/garth_3.jpg"},
  { label: "garth_4", file: "images/garth/garth_4.jpg"},
  { label: "garth_5", file: "images/garth/garth_5.jpg"}
];

const imagelist_yoshiki = [
  { label: "yoshiki_1", file: "images/yoshiki/yoshiki_1.jpg"},
  { label: "yoshiki_2", file: "images/yoshiki/yoshiki_2.jpg"},
  { label: "yoshiki_3", file: "images/yoshiki/yoshiki_3.jpg"},
  { label: "yoshiki_4", file: "images/yoshiki/yoshiki_4.jpg"},
  { label: "yoshiki_5", file: "images/yoshiki/yoshiki_5.jpg"},
  { label: "yoshiki_6", file: "images/yoshiki/yoshiki_6.jpg"}
];

const imagelist_uta = [
  { label: "uta_1", file: "images/uta/uta_1.jpg"},
  { label: "uta_2", file: "images/uta/uta_2.jpg"},
  { label: "uta_3", file: "images/uta/uta_3.jpg"},
  { label: "uta_4", file: "images/uta/uta_4.jpg"},
  { label: "uta_5", file: "images/uta/uta_5.jpg"}
];

//ボタンを格納する場所
const container = document.getElementById("audioButtons");

/*
//ループでボタンを自動生成（ホーク）
audiolist_hawk.forEach(item =>{
  const button =
  document.createElement("button");
  button.textContent = item.label;

  //クリック時の処理を定義
  button.addEventListener("click", () =>{
    const audio = new Audio(item.file);
    audio.play();
  });

  //ページにボタンを追加
  //container.appendChild(button);
});

//ループでボタンを自動生成（柳下）
audiolist_garth.forEach(item =>{
  const button =
  document.createElement("button");
  button.textContent = item.label;

  //クリック時の処理を定義
  button.addEventListener("click", () =>{
    const audio = new Audio(item.file);
    audio.play();
  });

  //ページにボタンを追加
  //container.appendChild(button);
});

//ループでボタンを自動生成（ヨシキ）
audiolist_yoshiki.forEach(item =>{
  const button =
  document.createElement("button");
  button.textContent = item.label;

  //クリック時の処理を定義
  button.addEventListener("click", () =>{
    const audio = new Audio(item.file);
    audio.play();
  });

  //ページにボタンを追加
  //container.appendChild(button);
});

//ループでボタンを自動生成（宇多丸）
audiolist_uta.forEach(item =>{
  const button =
  document.createElement("button");
  button.textContent = item.label;

  //クリック時の処理を定義
  button.addEventListener("click", () =>{
    const audio = new Audio(item.file);
    audio.play();
  });

  //ページにボタンを追加
  //container.appendChild(button);
});
*/

let startY = 0;
let pulling = false;

document.addEventListener("touchstart", (e) => {
  if (window.scrollY === 0) {
    startY = e.touches[0].clientY;
    pulling = true;
  }
});

document.addEventListener("touchmove", (e) => {
  if (!pulling) return;

  const distance = e.touches[0].clientY - startY;

  if (distance > 80) {
    pulling = false;

    // 更新
    loadSounds();
    renderButtons();
  }
});

document.addEventListener("touchend", () => {
  pulling = false;
});

///////////////////////////////////

const characters = [
  {
    name: "ホーク",
    sounds: audiolist_hawk,
    images: imagelist_hawk
  },
  {
    name: "柳下",
    sounds: audiolist_garth,
    images: imagelist_garth
  },
  {
    name: "ヨシキ",
    sounds: audiolist_yoshiki,
    images: imagelist_yoshiki
  },
  {
    name: "宇多丸",
    sounds: audiolist_uta,
    images: imagelist_uta
  }
];

const pages = document.getElementById("pages");
let scrollTimeout;

pages.addEventListener("scroll", () => {

  clearTimeout(scrollTimeout);

  scrollTimeout = setTimeout(() => {

    const index = Math.round(
      pages.scrollLeft / window.innerWidth
    );

    document.querySelectorAll(".button").forEach(btn=>{
      btn.classList.remove("active");
    });

    document.querySelectorAll(".button")[index]
      ?.classList.add("active");
  }, 100);

});

characters.forEach(character => {

  const page = document.createElement("div");
  page.className = "page";

  const title = document.createElement("h2");
  title.textContent = character.title;

  const grid = document.createElement("div");
  grid.className = "button-grid";

  character.sounds.forEach(item => {

    const button = document.createElement("button");
    button.className = "nes-btn is-primary";

    button.textContent = item.label;

    button.addEventListener("pointerdown", () => {
      button.classList.add("pressed");
    });

    button.addEventListener("pointerup", () => {
      button.classList.remove("pressed");
    });

    button.addEventListener("click", () => {
      const audio = new Audio(item.file);
      audio.play();
    });

    grid.appendChild(button);
  });

  page.appendChild(title);
  page.appendChild(grid);

  pages.appendChild(page);
});

function goToPage(index, button){
/*
  document.querySelectorAll(".page").forEach(page=>{
    page.scrollTop = 0;
  });

  document.querySelectorAll(".button").forEach(btn=>{
    btn.classList.remove("active");
  });

  button.classList.add("active");  

  document.getElementById("pages").scrollTo({
    left: window.innerWidth * index,
    behavior: "smooth"
  });
  */


  document.querySelectorAll(".button")
    .forEach(btn=>btn.classList.remove("active"));

  button.classList.add("active");

  pages.scrollTo({
    left: window.innerWidth * index,
    behavior:"smooth"
  });


}


const gachaButton =
  document.getElementById("gacha-button");

const gachaImage =
  document.getElementById("gacha-image");

gachaButton.addEventListener("click", () => {

  const character =
    characters[ Math.floor(Math.random() * characters.length)];

  const image =
    character.images[ Math.floor(Math.random() * character.images.length)];

  gachaImage.src = image.file;
  gachaImage.classList.remove("gacha-reveal");
  void gachaImage.offsetWidth;
  gachaImage.classList.add("gacha-reveal");
  
  const sound =
    character.sounds[ Math.floor(Math.random() * character.sounds.length)];

  new Audio(sound.file).play();
});

function resetGacha() {
  document.getElementById("gacha-image").src =
    "images/question.jpg";
}

function showMainPage(pageId){

  document.querySelectorAll(".main-page")
    .forEach(page => {
      page.style.display = "none";
    });

  document.getElementById(pageId)
    .style.display = "block";
  
    if(pageId === "gacha-page"){
    resetGacha();
  }
}

showMainPage("sound-page");