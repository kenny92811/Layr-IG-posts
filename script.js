const searchForm = document.querySelector('#searchForm');
const searchInput = document.querySelector('#searchInput');
const cards = [...document.querySelectorAll('.job-card')];
const filters = [...document.querySelectorAll('.filter')];
const emptyState = document.querySelector('#emptyState');
const modal = document.querySelector('#modal');
const modalTitle = document.querySelector('#modalTitle');
const modalText = document.querySelector('#modalText');

let selectedFilter = '全部';

function updateJobs() {
  const keyword = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  cards.forEach((card) => {
    const matchesFilter = selectedFilter === '全部' || card.dataset.category === selectedFilter;
    const matchesSearch = card.dataset.search.toLowerCase().includes(keyword);
    const show = matchesFilter && matchesSearch;
    card.style.display = show ? 'flex' : 'none';
    if (show) visibleCount += 1;
  });

  emptyState.style.display = visibleCount ? 'none' : 'block';
}

function openModal(title, text, buttonText) {
  modalTitle.textContent = title;
  modalText.textContent = text;
  document.querySelector('#modalConfirm').textContent = buttonText;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  selectedFilter = '全部';
  filters.forEach((filter) => filter.classList.toggle('active', filter.dataset.filter === '全部'));
  updateJobs();
  document.querySelector('#jobs').scrollIntoView({ behavior: 'smooth' });
});

document.querySelectorAll('[data-term]').forEach((button) => {
  button.addEventListener('click', () => {
    searchInput.value = button.dataset.term;
    searchForm.requestSubmit();
  });
});

filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    selectedFilter = filter.dataset.filter;
    filters.forEach((item) => item.classList.toggle('active', item === filter));
    updateJobs();
  });
});

document.querySelectorAll('.heart').forEach((button) => {
  button.addEventListener('click', () => {
    button.classList.toggle('saved');
    button.textContent = button.classList.contains('saved') ? '♥' : '♡';
  });
});

document.querySelectorAll('.apply').forEach((button) => {
  button.addEventListener('click', () => {
    const title = button.closest('.job-card').querySelector('h3').textContent;
    openModal(`準備申請「${title}」`, '建立個人檔案後，就能送出申請，並隨時追蹤進度。', '建立檔案並繼續');
  });
});

document.querySelector('#joinButton').addEventListener('click', () => openModal('歡迎加入實習導航', '建立帳號後，就能收藏職缺與追蹤申請進度。', '開始建立我的檔案'));
document.querySelector('#loginButton').addEventListener('click', () => openModal('歡迎回來', '登入後即可查看已收藏的職缺與申請進度。', '登入'));
document.querySelector('.close-modal').addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', (event) => { if (event.target === modal) modal.classList.remove('open'); });
document.querySelector('#modalConfirm').addEventListener('click', () => modal.classList.remove('open'));

// 將品牌與創辦人資訊直接呈現在網站介面上
document.querySelector('.ig品牌 b').textContent = 'Layr';
document.querySelector('.ig帳號 b').textContent = 'HBAM｜創辦人';
document.querySelector('.ig頂列 h1').textContent = '嗨，HBAM！今天想創作些什麼？';

// 貼文牆功能：照片只在使用者自己的瀏覽器內用於風格分析
const 牆面區=document.createElement('section');
牆面區.className='ig風格牆';
牆面區.innerHTML='<div class="ig區標"><div><p>我的風格地圖</p><h2>讓 Layr 讀懂你的貼文美感</h2></div><span id="牆面數量">0 / 20 張照片</span></div><div class="ig牆內容"><label class="ig牆上傳" for="牆面上傳"><input id="牆面上傳" type="file" accept="image/*" multiple><span>＋</span><b>放入你的 IG 貼文牆</b><small>最多可選 20 張照片，Layr 會在此瀏覽器內分析色彩風格</small></label><div class="ig風格結果" id="風格結果"><span class="ig結果圖示">♡</span><div><b>等待你的風格照片</b><p>上傳幾張喜歡的貼文，開始建立專屬模板。</p></div></div></div><div class="ig牆照片" id="牆面照片"></div>';
document.querySelector('.ig工作區').after(牆面區);

let 牆面檔案=[];
function 取得平均色(圖片){const 畫布=document.createElement('canvas'),畫筆=畫布.getContext('2d');畫布.width=40;畫布.height=40;畫筆.drawImage(圖片,0,0,40,40);const 資料=畫筆.getImageData(0,0,40,40).data;let 紅=0,綠=0,藍=0,數量=0;for(let 索引=0;索引<資料.length;索引+=16){紅+=資料[索引];綠+=資料[索引+1];藍+=資料[索引+2];數量+=1}return [Math.round(紅/數量),Math.round(綠/數量),Math.round(藍/數量)]}
function 套用風格(紅,綠,藍){const 明度=(紅+綠+藍)/3;let 主題='暮紫',字體='圓潤',版型='日記',名稱='夢幻甜美';if(藍>紅+18){主題='海洋';名稱='清透療癒'}else if(綠>紅&&綠>藍){主題='森林';名稱='自然溫柔'}else if(明度<105){主題='暮紫';字體='粗體';版型='大字';名稱='質感神秘'}else if(紅>綠+20){主題='奶油';字體='明體';名稱='暖調浪漫'}ig換類別('ig主題-',主題);ig換類別('ig字體-',字體);ig換類別('ig版型-',版型);document.querySelectorAll('.ig色彩項').forEach(按鈕=>按鈕.classList.toggle('ig已選',按鈕.dataset.igTheme===主題));document.querySelectorAll('.ig字體項').forEach(按鈕=>按鈕.classList.toggle('ig已選',按鈕.dataset.igFont===字體));document.querySelectorAll('.ig版型項').forEach(按鈕=>按鈕.classList.toggle('ig已選',按鈕.dataset.igLayout===版型));return 名稱}
document.querySelector('#牆面上傳').addEventListener('change',事件=>{const 新檔案=[...事件.target.files];牆面檔案=[...牆面檔案,...新檔案].slice(0,20);const 照片區=document.querySelector('#牆面照片');照片區.innerHTML='';document.querySelector('#牆面數量').textContent=`${牆面檔案.length} / 20 張照片`;let 紅=0,綠=0,藍=0,完成數=0;牆面檔案.forEach((檔案,索引)=>{const 圖片=new Image();圖片.onload=()=>{const [r,g,b]=取得平均色(圖片);紅+=r;綠+=g;藍+=b;完成數+=1;const 縮圖=document.createElement('button');縮圖.className='ig牆縮圖';縮圖.innerHTML=`<img src="${圖片.src}" alt="你的貼文照片 ${索引+1}"><span>套用這張</span>`;縮圖.addEventListener('click',()=>{ig照片.innerHTML=`<img src="${圖片.src}" alt="選用的貼文照片">`;ig顯示提示('已將這張照片加入你的新貼文')});照片區.appendChild(縮圖);if(完成數===牆面檔案.length){const 名稱=套用風格(Math.round(紅/完成數),Math.round(綠/完成數),Math.round(藍/完成數));document.querySelector('#風格結果').innerHTML=`<span class="ig結果圖示">✦</span><div><b>你的風格是「${名稱}」</b><p>已依照你的貼文牆，自動套用專屬色彩與模板。</p></div>`;ig顯示提示('你的專屬風格模板已準備好')}};圖片.src=URL.createObjectURL(檔案)})});

// 拾光排版的即時預覽與客製化操作
const ig文字欄=document.querySelector('#貼文文字'),ig預覽文字=document.querySelector('#預覽文字'),ig字數=document.querySelector('#字數'),ig貼文=document.querySelector('#貼文預覽'),ig照片=document.querySelector('#預覽照片'),ig提示=document.querySelector('#提示');let ig縮放=100;
function ig更新文字(){ig預覽文字.textContent=ig文字欄.value;ig字數.textContent=ig文字欄.value.length}function ig顯示提示(文字){ig提示.textContent=文字;ig提示.classList.add('ig顯示');setTimeout(()=>ig提示.classList.remove('ig顯示'),2200)}ig文字欄.addEventListener('input',ig更新文字);ig更新文字();
document.querySelectorAll('[data-ig-tab]').forEach(按鈕=>按鈕.addEventListener('click',()=>{document.querySelectorAll('[data-ig-tab]').forEach(項目=>項目.classList.toggle('ig分頁目前',項目===按鈕));document.querySelectorAll('[data-ig-panel]').forEach(面板=>面板.classList.toggle('ig隱藏',面板.dataset.igPanel!==按鈕.dataset.igTab))}));
function ig選取(選擇器,按鈕){document.querySelectorAll(選擇器).forEach(項目=>項目.classList.toggle('ig已選',項目===按鈕))}function ig換類別(前綴,值){ig貼文.className=ig貼文.className.replace(new RegExp(`${前綴}\\S+`,'g'),'')+` ${前綴}${值}`}
document.querySelectorAll('.ig色彩項').forEach(按鈕=>按鈕.addEventListener('click',()=>{ig選取('.ig色彩項',按鈕);ig換類別('ig主題-',按鈕.dataset.igTheme)}));document.querySelectorAll('.ig字體項').forEach(按鈕=>按鈕.addEventListener('click',()=>{ig選取('.ig字體項',按鈕);ig換類別('ig字體-',按鈕.dataset.igFont)}));document.querySelectorAll('.ig版型項').forEach(按鈕=>按鈕.addEventListener('click',()=>{ig選取('.ig版型項',按鈕);ig換類別('ig版型-',按鈕.dataset.igLayout)}));
document.querySelector('#照片上傳').addEventListener('change',事件=>{const 檔案=事件.target.files[0];if(!檔案)return;ig照片.innerHTML=`<img src="${URL.createObjectURL(檔案)}" alt="你的上傳照片">`;document.querySelector('.ig上傳 b').textContent='已加入你的照片'});function ig更新縮放(){ig貼文.style.transform=`scale(${ig縮放/100})`;document.querySelector('#比例').textContent=`${ig縮放}%`}document.querySelector('#放大').addEventListener('click',()=>{ig縮放=Math.min(110,ig縮放+10);ig更新縮放()});document.querySelector('#縮小').addEventListener('click',()=>{ig縮放=Math.max(80,ig縮放-10);ig更新縮放()});document.querySelector('#草稿按鈕').addEventListener('click',()=>ig顯示提示('已儲存到你的草稿'));document.querySelector('#新建按鈕').addEventListener('click',()=>ig文字欄.focus());
// 下載功能會製作一張 1080 × 1080 的貼文圖片
document.querySelector('#下載按鈕').addEventListener('click',()=>{const 畫布=document.createElement('canvas'),尺寸=1080;畫布.width=尺寸;畫布.height=尺寸;const 畫筆=畫布.getContext('2d'),主題=[...ig貼文.classList].find(類別=>類別.startsWith('ig主題-')),顏色={'ig主題-奶油':['#f9f1df','#edbd8b'],'ig主題-海洋':['#e2f3ef','#76aab6'],'ig主題-暮紫':['#f1e8f4','#a887b6'],'ig主題-森林':['#edf0e1','#78917a']}[主題],漸層=畫筆.createLinearGradient(0,0,尺寸,尺寸);漸層.addColorStop(0,顏色[0]);漸層.addColorStop(1,顏色[1]);畫筆.fillStyle=漸層;畫筆.fillRect(0,0,尺寸,尺寸);畫筆.fillStyle='#343136';畫筆.font='bold 75px sans-serif';ig文字欄.value.split('\n').forEach((行,索引)=>畫筆.fillText(行,105,670+索引*100));const 連結=document.createElement('a');連結.download='我的拾光貼文.png';連結.href=畫布.toDataURL();連結.click();ig顯示提示('貼文圖片已開始下載')});
