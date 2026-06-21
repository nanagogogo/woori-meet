// Core Data: Major Transportation Hubs in Seoul / Gyeonggi (Candidates for Midpoint)
const TRANSIT_HUBS = [
  { name: '강남역', lat: 37.4979, lng: 127.0276, lines: ['2호선', '신분당선'], region: '남부' },
  { name: '홍대입구역', lat: 37.5575, lng: 126.9244, lines: ['2호선', '경의중앙선', '공항철도'], region: '서부' },
  { name: '서울역', lat: 37.5547, lng: 126.9707, lines: ['1호선', '4호선', '경의중앙선', '공항철도'], region: '도심' },
  { name: '신촌역', lat: 37.5552, lng: 126.9369, lines: ['2호선'], region: '서부' },
  { name: '여의도역', lat: 37.5216, lng: 126.9242, lines: ['5호선', '9호선'], region: '영등포/여의도' },
  { name: '잠실역', lat: 37.5133, lng: 127.1001, lines: ['2호선', '8호선'], region: '동부' },
  { name: '성수역', lat: 37.5446, lng: 127.0560, lines: ['2호선'], region: '동부' },
  { name: '신림역', lat: 37.4843, lng: 126.9297, lines: ['2호선', '신림선'], region: '남부' },
  { name: '사당역', lat: 37.4766, lng: 126.9816, lines: ['2호선', '4호선'], region: '남부' },
  { name: '고속터미널역', lat: 37.5049, lng: 127.0049, lines: ['3호선', '7호선', '9호선'], region: '남부' },
  { name: '종로3가역', lat: 37.5716, lng: 126.9918, lines: ['1호선', '3호선', '5호선'], region: '도심' },
  { name: '왕십리역', lat: 37.5615, lng: 127.0375, lines: ['2호선', '5호선', '수인분당선', '경의중앙선'], region: '동부' },
  { name: '건대입구역', lat: 37.5404, lng: 127.0700, lines: ['2호선', '7호선'], region: '동부' },
  { name: '혜화역', lat: 37.5822, lng: 127.0019, lines: ['4호선'], region: '도심' },
  { name: '합정역', lat: 37.5495, lng: 126.9138, lines: ['2호선', '6호선'], region: '서부' },
  { name: '용산역', lat: 37.5298, lng: 126.9648, lines: ['1호선', '경의중앙선'], region: '도심' },
  { name: '영등포역', lat: 37.5158, lng: 126.9073, lines: ['1호선'], region: '영등포/여의도' },
  { name: '노량진역', lat: 37.5142, lng: 126.9427, lines: ['1호선', '9호선'], region: '영등포/여의도' },
  { name: '동대문역사문화공원역', lat: 37.5657, lng: 127.0078, lines: ['2호선', '4호선', '5호선'], region: '도심' },
  { name: '교대역', lat: 37.4928, lng: 127.0138, lines: ['2호선', '3호선'], region: '남부' },
  { name: '양재역', lat: 37.4841, lng: 127.0346, lines: ['3호선', '신분당선'], region: '남부' },
  { name: '선릉역', lat: 37.5045, lng: 127.0490, lines: ['2호선', '수인분당선'], region: '남부' },
  { name: '삼성역', lat: 37.5088, lng: 127.0631, lines: ['2호선'], region: '남부' },
  { name: '천호역', lat: 37.5386, lng: 127.1232, lines: ['5호선', '8호선'], region: '동부' },
  { name: '청량리역', lat: 37.5801, lng: 127.0450, lines: ['1호선', '경의중앙선', '수인분당선'], region: '북부' },
  { name: '수서역', lat: 37.4874, lng: 127.1014, lines: ['3호선', '수인분당선'], region: '남부' },
  { name: '판교역', lat: 37.3948, lng: 127.1112, lines: ['신분당선', '경강선'], region: '성남/판교' },
  { name: '정자역', lat: 37.3686, lng: 127.1089, lines: ['수인분당선', '신분당선'], region: '성남/분당' },
  { name: '야탑역', lat: 37.4112, lng: 127.1287, lines: ['수인분당선'], region: '성남/분당' },
  { name: '서현역', lat: 37.3850, lng: 127.1234, lines: ['수인분당선'], region: '성남/분당' },
  { name: '수원역', lat: 37.2662, lng: 126.9998, lines: ['1호선', '수인분당선'], region: '수원' },
  { name: '인덕원역', lat: 37.4042, lng: 126.9798, lines: ['4호선'], region: '안양' },
  { name: '범계역', lat: 37.3898, lng: 126.9508, lines: ['4호선'], region: '안양' },
  { name: '금정역', lat: 37.3722, lng: 126.9434, lines: ['1호선', '4호선'], region: '군포/안양' },
  { name: '부평역', lat: 37.4895, lng: 126.7248, lines: ['1호선', '인천1호선'], region: '인천/부평' },
  { name: '송도역', lat: 37.4283, lng: 126.6508, lines: ['수인분당선'], region: '인천/송도' },
  { name: '일산역', lat: 37.6759, lng: 126.7701, lines: ['경의중앙선'], region: '고양/일산' },
  { name: '대화역', lat: 37.6759, lng: 126.7478, lines: ['3호선'], region: '고양/일산' },
  { name: '연신내역', lat: 37.6189, lng: 126.9209, lines: ['3호선', '6호선'], region: '북부' },
  { name: '노원역', lat: 37.6542, lng: 127.0609, lines: ['4호선', '7호선'], region: '북부' },
  { name: '창동역', lat: 37.6532, lng: 127.0477, lines: ['1호선', '4호선'], region: '북부' },
  { name: '상봉역', lat: 37.5966, lng: 127.0852, lines: ['7호선', '경의중앙선', '경춘선'], region: '동부' },
  { name: '구로디지털단지역', lat: 37.4853, lng: 126.9015, lines: ['2호선'], region: '남부' },
  { name: '신도림역', lat: 37.5089, lng: 126.8913, lines: ['1호선', '2호선'], region: '남부' },
  { name: '당산역', lat: 37.5348, lng: 126.9027, lines: ['2호선', '9호선'], region: '서부' },
  { name: '여의나루역', lat: 37.5271, lng: 126.9328, lines: ['5호선'], region: '영등포/여의도' },
  { name: '이태원역', lat: 37.5345, lng: 126.9942, lines: ['6호선'], region: '도심' },
  { name: '충무로역', lat: 37.5612, lng: 126.9942, lines: ['3호선', '4호선'], region: '도심' },
  { name: '공덕역', lat: 37.5432, lng: 126.9515, lines: ['5호선', '6호선', '경의중앙선', '공항철도'], region: '도심/서부' },
  { name: '가산디지털단지역', lat: 37.4803, lng: 126.8828, lines: ['7호선', '1호선'], region: '남부' },
  { name: '광화문역', lat: 37.5715, lng: 126.9768, lines: ['5호선'], region: '도심' }
];

// App State
let peopleCount = 0;
const people = []; // Array of { id, name, address, lat, lng }
let map = null;
let markersGroup = null;
let pathGroup = null;
let searchDebounceTimers = {};
let currentMidpoint = null;

// DOM Elements
const inputsListEl = document.getElementById('inputs-list');
const addPersonBtn = document.getElementById('add-person-btn');
const calculateBtn = document.getElementById('calculate-btn');
const inputScreen = document.getElementById('input-screen');
const resultScreen = document.getElementById('result-screen');
const settingsBtn = document.getElementById('settings-btn');
const settingsModal = document.getElementById('settings-modal');
const closeSettingsBtn = document.getElementById('close-settings-btn');
const saveSettingsBtn = document.getElementById('save-settings-btn');
const resetSettingsBtn = document.getElementById('reset-settings-btn');
const backToInputBtn = document.getElementById('back-to-input-btn');
const copyLinkBtn = document.getElementById('copy-link-btn');
const kakaoShareBtn = document.getElementById('kakao-share-btn');
const toastContainer = document.getElementById('toast-container');

// Settings Fields
const kakaoJsKeyInput = document.getElementById('kakao-js-key');
const kakaoRestKeyInput = document.getElementById('kakao-rest-key');

// Recommendation Tab Data (Structured Local database templates to display beautiful results)
const RECOMMENDATION_TEMPLATES = {
  food: [
    { name: "{station} 맛찬들 왕소금구이", desc: "도톰한 숙성 생삼겹살과 목살이 맛있는 고기구이 전문점", rating: 4.8, dist: "180m", tags: ["#삼겹살", "#육즙가득", "#직접구워줌"] },
    { name: "{station} 미망 카츠 & 파스타", desc: "바삭하고 두툼한 수제 돈카츠와 깊은 크림 파스타 전문 맛집", rating: 4.7, dist: "230m", tags: ["#일식돈카츠", "#파스타", "#감성식당"] },
    { name: "{station} 갓잇 (GOD EAT)", desc: "깔끔하고 세련된 멕시칸 타코 및 화이타 피에스타 맛집", rating: 4.9, dist: "350m", tags: ["#타코", "#멕시칸", "#비주얼갑"] },
    { name: "{station} 스시이치", desc: "매일 신선한 제철 생선으로 가성비 훌륭한 디너/런치 초밥 세트", rating: 4.6, dist: "150m", tags: ["#초밥", "#오마카세급", "#가성비"] }
  ],
  cafe: [
    { name: "블루보틀 {station}점", desc: "정성껏 내린 싱글오리진 브루잉 커피와 미니멀한 공간 인테리어", rating: 4.5, dist: "120m", tags: ["#스페셜티", "#브루잉커피", "#인스타감성"] },
    { name: "카페 레이어드 {station} 아틀리에", desc: "다양하고 아기자기한 유럽풍 스콘과 수제 케이크 전문 베이커리 카페", rating: 4.7, dist: "280m", tags: ["#스콘맛집", "#디저트헤븐", "#유럽감성"] },
    { name: "오설록 티하우스 {station} 스토어", desc: "녹차의 진수를 맛볼 수 있는 프리미엄 티 룸 및 마차 아이스크림", rating: 4.6, dist: "210m", tags: ["#말차아이스크림", "#전통티", "#조용한분위기"] },
    { name: "어반 소스 (Urban Source)", desc: "도심 속 정원과 루프탑이 펼쳐지는 초대형 복합 문화 카페", rating: 4.7, dist: "410m", tags: ["#루프탑", "#대형카페", "#야외정원"] }
  ],
  park: [
    { name: "보드게임카페 레드버튼 {station}점", desc: "독립된 프라이빗 룸에서 즐기는 다양한 장르의 500여종 보드게임", rating: 4.8, dist: "90m", tags: ["#실내데이트", "#보드게임", "#단체모임"] },
    { name: "{station} 방탈출 제로월드", desc: "압도적인 스케일과 탄탄한 스토리 라인으로 몰입감 넘치는 프리미엄 방탈출", rating: 4.9, dist: "320m", tags: ["#방탈출", "#스릴러", "#액티비티"] },
    { name: "인생네컷 {station} 중앙점", desc: "친구들과 최고의 추억을 남길 수 있는 화사한 조명의 셀프 스튜디오", rating: 4.6, dist: "70m", tags: ["#포토존", "#추억저장", "#소품완비"] },
    { name: "{station} 올림픽공원 / 센트럴파크", desc: "산책로와 자전거 코스가 잘 갖춰진 도심 속 힐링 녹지 정원", rating: 4.7, dist: "450m", tags: ["#산책로", "#돗자리피크닉", "#자연힐링"] }
  ]
};

// Initialize Application
window.addEventListener('DOMContentLoaded', () => {
  // Lucide Icons init
  lucide.createIcons();

  // Load Saved API keys from localStorage
  loadSettings();

  // Load state from URL parameters if available
  const urlState = parseUrlState();
  if (urlState) {
    restoreAppState(urlState);
  } else {
    // Default setup: 2 members
    addPersonInput('철수');
    addPersonInput('영희');
  }

  // Set up Event Listeners
  addPersonBtn.addEventListener('click', () => {
    if (peopleCount < 6) {
      addPersonInput();
    } else {
      showToast('인원은 최대 6명까지만 추가할 수 있습니다.', 'warning');
    }
  });

  calculateBtn.addEventListener('click', handleCalculate);

  settingsBtn.addEventListener('click', () => {
    settingsModal.classList.add('active');
  });

  closeSettingsBtn.addEventListener('click', () => {
    settingsModal.classList.remove('active');
  });

  saveSettingsBtn.addEventListener('click', saveSettings);
  resetSettingsBtn.addEventListener('click', resetSettings);

  backToInputBtn.addEventListener('click', () => {
    resultScreen.classList.remove('active');
    inputScreen.classList.add('active');
    // Resize map on toggle back to ensure proper Leaflet layout
    setTimeout(() => {
      if (map) map.invalidateSize();
    }, 400);
  });

  copyLinkBtn.addEventListener('click', handleCopyLink);
  kakaoShareBtn.addEventListener('click', handleKakaoShare);

  // Recommendations Tab Navigation
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');
      const category = e.currentTarget.getAttribute('data-tab');
      renderRecommendations(category);
    });
  });

  // Dynamic Validation when typing inside search inputs
  document.addEventListener('input', (e) => {
    if (e.target.classList.contains('input-field')) {
      validateForm();
    }
  });
});

// Load Settings from localStorage
function loadSettings() {
  const jsKey = localStorage.getItem('kakao_js_key') || '';
  const restKey = localStorage.getItem('kakao_rest_key') || '';
  kakaoJsKeyInput.value = jsKey;
  kakaoRestKeyInput.value = restKey;

  if (jsKey) {
    loadKakaoSDK(jsKey);
  }
}

// Save Settings to localStorage
function saveSettings() {
  const jsKey = kakaoJsKeyInput.value.trim();
  const restKey = kakaoRestKeyInput.value.trim();

  localStorage.setItem('kakao_js_key', jsKey);
  localStorage.setItem('kakao_rest_key', restKey);

  showToast('설정이 성공적으로 저장되었습니다!', 'success');
  settingsModal.classList.remove('active');

  if (jsKey) {
    loadKakaoSDK(jsKey);
  } else {
    // Remove Kakao Script if deleted
    const script = document.getElementById('kakao-sdk-script');
    if (script) script.src = '';
  }
}

// Reset Settings
function resetSettings() {
  kakaoJsKeyInput.value = '';
  kakaoRestKeyInput.value = '';
  localStorage.removeItem('kakao_js_key');
  localStorage.removeItem('kakao_rest_key');
  showToast('API 설정이 초기화되었습니다.', 'info');
  settingsModal.classList.remove('active');
  const script = document.getElementById('kakao-sdk-script');
  if (script) script.src = '';
}

// Load Kakao JS SDK Dynamically
function loadKakaoSDK(appKey) {
  const script = document.getElementById('kakao-sdk-script');
  script.src = `https://developers.kakao.com/sdk/js/kakao.min.js`;
  script.onload = () => {
    if (window.Kakao && !window.Kakao.isInitialized()) {
      window.Kakao.init(appKey);
    }
  };
}

// Toast System
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = 'info';
  if (type === 'success') icon = 'check-circle';
  if (type === 'warning') icon = 'alert-triangle';
  if (type === 'danger') icon = 'x-circle';

  toast.innerHTML = `
    <i data-lucide="${icon}"></i>
    <span>${message}</span>
  `;
  toastContainer.appendChild(toast);
  lucide.createIcons();

  // Animate Out
  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }, 3500);
}

// Add Person Input Row dynamically
function addPersonInput(customName = null, address = '', lat = null, lng = null) {
  peopleCount++;
  const id = Date.now() + Math.random().toString(36).substr(2, 9);
  const name = customName || `이름 ${peopleCount}`;

  const row = document.createElement('div');
  row.className = 'input-row';
  row.id = `row-${id}`;
  row.innerHTML = `
    <div class="person-name-wrapper">
      <input type="text" class="input-field name-input" id="name-${id}" placeholder="${name}" value="${customName ? name : ''}" aria-label="이름">
    </div>
    <div class="person-address-wrapper" id="address-wrap-${id}">
      <input type="text" class="input-field address-input" id="address-${id}" placeholder="출발지 (지하철역 or 주소) 입력" value="${address}" autocomplete="off" aria-label="출발지 주소">
      <div class="input-loader"></div>
      <div class="autocomplete-dropdown" id="dropdown-${id}"></div>
    </div>
    <button type="button" class="btn-trash" id="delete-${id}" title="삭제" aria-label="삭제">
      <i data-lucide="trash-2"></i>
    </button>
  `;

  inputsListEl.appendChild(row);
  lucide.createIcons();

  // Save in local tracking array
  people.push({ id, name: name, address, lat, lng });

  // Add Event Listeners for autocomplete and trash bin
  const addressInput = document.getElementById(`address-${id}`);
  const nameInput = document.getElementById(`name-${id}`);
  const dropdown = document.getElementById(`dropdown-${id}`);
  const trashBtn = document.getElementById(`delete-${id}`);

  // Auto update object names
  nameInput.addEventListener('input', () => {
    const person = people.find(p => p.id === id);
    if (person) person.name = nameInput.value.trim() || name;
  });

  // Setup Geocoding autocomplete
  addressInput.addEventListener('input', (e) => {
    const text = e.target.value.trim();
    // Reset geocoded coordinates on input changes
    const person = people.find(p => p.id === id);
    if (person) {
      person.address = text;
      person.lat = null;
      person.lng = null;
    }
    
    // Perform autocompletes
    clearTimeout(searchDebounceTimers[id]);
    if (text.length >= 2) {
      searchDebounceTimers[id] = setTimeout(() => {
        getGeocodingSuggestions(text, id, dropdown);
      }, 400);
    } else {
      dropdown.classList.remove('active');
    }
    validateForm();
  });

  // Hide autocomplete on blur (with delay to allow item clicks)
  addressInput.addEventListener('blur', () => {
    setTimeout(() => {
      dropdown.classList.remove('active');
    }, 200);
  });

  // Show suggestions when focused if text is already entered
  addressInput.addEventListener('focus', () => {
    if (addressInput.value.trim().length >= 2) {
      dropdown.classList.add('active');
    }
  });

  // Remove Input Row Handler
  trashBtn.addEventListener('click', () => {
    if (peopleCount <= 2) {
      showToast('출발지는 최소 2개 이상 입력되어야 합니다.', 'warning');
      return;
    }
    row.classList.add('fade-out');
    row.addEventListener('animationend', () => {
      row.remove();
      // Remove from array
      const index = people.findIndex(p => p.id === id);
      if (index > -1) people.splice(index, 1);
      peopleCount--;
      validateForm();
    });
  });

  validateForm();
}

// Autocomplete suggestions: Preset transit hubs + Nominatim OpenStreetMap
async function getGeocodingSuggestions(query, id, dropdownEl) {
  const results = [];
  const queryLower = query.toLowerCase();

  // 1. Search locally in main transit hubs (Instant, Offline)
  const localMatches = TRANSIT_HUBS.filter(h => h.name.toLowerCase().includes(queryLower));
  localMatches.forEach(match => {
    results.push({
      name: match.name,
      sub: `${match.lines.join(', ')} (${match.region})`,
      lat: match.lat,
      lng: match.lng,
      isLocal: true
    });
  });

  // 2. Fetch from Nominatim API if query is more detailed or no local matches
  const wrapper = document.getElementById(`address-wrap-${id}`);
  wrapper.classList.add('loading');

  try {
    const kakaoRestKey = localStorage.getItem('kakao_rest_key') || '';
    
    // If Kakao REST Key is available, use Kakao Address search for Korea
    if (kakaoRestKey) {
      const response = await fetch(`https://dapi.kakao.com/v2/local/search/keyword.json?query=${encodeURIComponent(query)}&rect=126.0,37.0,128.0,38.5&size=5`, {
        headers: { 'Authorization': `KakaoAK ${kakaoRestKey}` }
      });
      if (response.ok) {
        const data = await response.json();
        if (data.documents && data.documents.length > 0) {
          data.documents.forEach(doc => {
            // Prevent exact name duplicates
            if (!results.some(r => r.name === doc.place_name)) {
              results.push({
                name: doc.place_name,
                sub: doc.road_address_name || doc.address_name,
                lat: parseFloat(doc.y),
                lng: parseFloat(doc.x),
                isLocal: false
              });
            }
          });
        }
      }
    } else {
      // Fallback: Fetch from Nominatim OpenStreetMap Geocoder (Free/No-Key)
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=kr&limit=5`, {
        headers: { 'User-Agent': 'WooriMeetApp/1.0' }
      });
      if (response.ok) {
        const data = await response.json();
        data.forEach(item => {
          // Process display name to make it look clean (Korean addresses can be long)
          const parts = item.display_name.split(',').map(p => p.trim());
          const name = parts[0];
          let sub = parts.slice(1, 4).join(', ');
          if (sub.endsWith(', 대한민국')) sub = sub.replace(', 대한민국', '');

          // Check for duplication
          if (!results.some(r => r.name.toLowerCase() === name.toLowerCase())) {
            results.push({
              name: name,
              sub: sub || '대한민국',
              lat: parseFloat(item.lat),
              lng: parseFloat(item.lon),
              isLocal: false
            });
          }
        });
      }
    }
  } catch (err) {
    console.error('Geocoding error:', err);
  } finally {
    wrapper.classList.remove('loading');
  }

  // Populate Dropdown
  if (results.length > 0) {
    dropdownEl.innerHTML = results.map(res => `
      <div class="suggestion-item" data-lat="${res.lat}" data-lng="${res.lng}" data-name="${res.name}">
        <i data-lucide="${res.isLocal ? 'subway' : 'map-pin'}"></i>
        <div style="display:flex; flex-direction:column; gap:2px; flex-grow:1; min-width:0;">
          <span class="suggestion-name">${res.name}</span>
          <span class="suggestion-sub" style="font-size:0.75rem; color:var(--text-muted); text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">${res.sub}</span>
        </div>
      </div>
    `).join('');
    dropdownEl.classList.add('active');
    lucide.createIcons();

    // Attach click events
    dropdownEl.querySelectorAll('.suggestion-item').forEach(item => {
      item.addEventListener('click', (e) => {
        const clickedItem = e.currentTarget;
        const lat = parseFloat(clickedItem.getAttribute('data-lat'));
        const lng = parseFloat(clickedItem.getAttribute('data-lng'));
        const name = clickedItem.getAttribute('data-name');
        
        const addressInput = document.getElementById(`address-${id}`);
        addressInput.value = name;

        // Save selection details into people array state
        const person = people.find(p => p.id === id);
        if (person) {
          person.address = name;
          person.lat = lat;
          person.lng = lng;
        }

        dropdownEl.classList.remove('active');
        validateForm();
      });
    });
  } else {
    dropdownEl.classList.remove('active');
  }
}

// Form validation: Enable button only when all fields have geocoded coordinates
function validateForm() {
  let allValid = true;
  people.forEach(p => {
    const input = document.getElementById(`address-${p.id}`);
    const inputVal = input ? input.value.trim() : '';
    // If the text is empty OR coordinates haven't been resolved yet, it's invalid
    if (inputVal === '' || p.lat === null || p.lng === null) {
      allValid = false;
    }
  });

  calculateBtn.disabled = !allValid;
}

// Main execution process: Coordinates Solver
async function handleCalculate() {
  // Triple check that all people have coordinates
  const unmapped = people.filter(p => p.lat === null || p.lng === null);
  if (unmapped.length > 0) {
    showToast('모든 주소의 검색 제안 목록을 클릭하여 위경도를 확정해주세요.', 'warning');
    return;
  }

  // Get selected mode
  const modeVal = document.querySelector('input[name="search-mode"]:checked').value; // 'time' or 'distance'

  // Calculate Midpoint Station
  const result = solveOptimalMidpoint(people, modeVal);
  if (!result) {
    showToast('중간 지점 계산 중 오류가 발생했습니다. 출발지를 다시 입력해주세요.', 'danger');
    return;
  }

  currentMidpoint = result.hub;

  // Toggle Screen View with transition
  inputScreen.classList.remove('active');
  resultScreen.classList.add('active');

  // Render Result Panels
  renderResultUI(result, modeVal);

  // Initialize and Render Map after viewport transition completes
  setTimeout(() => {
    initLeafletMap(people, result.hub);
  }, 300);
}

// Haversine Distance Helper Formula (Calculates absolute spherical distance in km)
function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth Radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

// Heuristic Public Transit Simulator
function estimateTransitCost(fromLat, fromLng, toHub, mode) {
  const dist = calculateHaversineDistance(fromLat, fromLng, toHub.lat, toHub.lng);
  
  if (mode === 'distance') {
    // Estimate actual road/route distance (usually 1.25x the direct distance in Korea)
    return parseFloat((dist * 1.25).toFixed(1));
  } else {
    // Estimating transit travel time (Minutes)
    let speed = 25; // Average public transit speed in Seoul urban area (km/h)
    let baseTime = 8; // Base waiting, boarding, and ticketing penalty in minutes

    // 1. Walk / Local Bus model for short distances (Under 2.5km)
    if (dist < 2.5) {
      speed = 12; // slow local bus/walking combination
      baseTime = 4;
    }
    // 2. High-speed express subway/commuter lines for far distances (Over 25km)
    else if (dist > 25) {
      speed = 42; // GTX, Shinbundang line, or Expressway express routes
      baseTime = 15;
    }

    let estimatedTime = (dist / speed) * 60 + baseTime;

    // Apply subway line match bonus (simulates no-transfer direct trip)
    // In our simplified engine, if the departure point matches any main hub, check line intersection
    const matchingStartHub = TRANSIT_HUBS.find(h => calculateHaversineDistance(fromLat, fromLng, h.lat, h.lng) < 0.2);
    if (matchingStartHub) {
      const commonLine = matchingStartHub.lines.some(l => toHub.lines.includes(l));
      if (commonLine) {
        // Direct train! Reduce travel time (faster speed multiplier + lower transfer penalty)
        estimatedTime = (dist / (speed * 1.15)) * 60 + 4;
      }
    }

    return Math.max(8, Math.round(estimatedTime)); // Minimum travel time set to 8 minutes
  }
}

// Standard Deviation solver to find the fairest midpoint
function solveOptimalMidpoint(party, mode) {
  let bestHub = null;
  let lowestScore = Infinity;
  let bestTravelDetails = [];
  let bestMetrics = {};

  // Evaluate each Transit Hub as a candidate midpoint
  TRANSIT_HUBS.forEach(hub => {
    const costs = party.map(p => estimateTransitCost(p.lat, p.lng, hub, mode));
    
    // Statistical Metrics
    const sum = costs.reduce((a, b) => a + b, 0);
    const average = sum / party.length;
    
    const squaredDiffs = costs.map(c => Math.pow(c - average, 2));
    const variance = squaredDiffs.reduce((a, b) => a + b, 0) / party.length;
    const stdDev = Math.sqrt(variance);

    // Composite Penalty Score: Minimize Variance strongly, but also penalize high average travel time
    // Score = Standard Deviation + (0.15 * Average Cost)
    const compositeScore = stdDev + (0.15 * average);

    if (compositeScore < lowestScore) {
      lowestScore = compositeScore;
      bestHub = hub;
      bestTravelDetails = party.map((p, idx) => ({
        name: p.name,
        address: p.address,
        lat: p.lat,
        lng: p.lng,
        value: costs[idx]
      }));
      bestMetrics = {
        average: parseFloat(average.toFixed(1)),
        stdDev: parseFloat(stdDev.toFixed(1))
      };
    }
  });

  return {
    hub: bestHub,
    details: bestTravelDetails,
    metrics: bestMetrics
  };
}

// Render computed data on Result board
function renderResultUI(result, mode) {
  const isTime = mode === 'time';
  const unit = isTime ? '분' : 'km';
  
  // Hero Recommendation Header
  const stationNameEl = document.getElementById('recommendation-station-name');
  const summaryEl = document.getElementById('recommendation-summary');
  
  stationNameEl.innerText = `${result.hub.name} (${result.hub.lines.join('/')})`;
  
  // Customize summary text based on average time
  if (isTime) {
    summaryEl.innerText = `모든 인원의 대중교통 평균 소요 시간이 약 ${result.metrics.average}분이며, 편차가 ${result.metrics.stdDev}분에 불과하여 모두가 고르게 이동할 수 있는 최적의 지하철역입니다.`;
  } else {
    summaryEl.innerText = `모든 인원의 평균 이동 거리가 약 ${result.metrics.average}km 이며, 편차가 ${result.metrics.stdDev}km로 모두가 가장 비슷한 거리를 이동할 수 있는 최적의 약속 장소입니다.`;
  }

  // Variance Badge setup
  const varianceBadge = document.getElementById('variance-badge');
  const textTitle = document.getElementById('chart-section-title');
  
  textTitle.innerText = isTime ? '인원별 대중교통 소요 시간' : '인원별 이동 거리';
  varianceBadge.innerText = `편차: ${result.metrics.stdDev}${unit}`;
  
  // Color code badge based on variance size (high vs low)
  const threshold = isTime ? 6 : 1.5;
  if (result.metrics.stdDev > threshold) {
    varianceBadge.className = 'variance-badge high-variance';
  } else {
    varianceBadge.className = 'variance-badge';
  }

  // Render Horizontal Bar Charts
  const chartListEl = document.getElementById('travel-charts-list');
  chartListEl.innerHTML = '';

  // Find max value to calibrate bar widths proportionally
  const maxVal = Math.max(...result.details.map(d => d.value), 1);

  result.details.forEach((person, idx) => {
    const percentage = Math.max(15, (person.value / maxVal) * 100);
    
    // Soft custom colors for each person bar (6 distinct themes)
    const gradients = [
      'linear-gradient(90deg, #6366f1, #a855f7)',
      'linear-gradient(90deg, #ec4899, #f43f5e)',
      'linear-gradient(90deg, #10b981, #059669)',
      'linear-gradient(90deg, #f59e0b, #d97706)',
      'linear-gradient(90deg, #06b6d4, #0891b2)',
      'linear-gradient(90deg, #84cc16, #65a30d)'
    ];
    const barGradient = gradients[idx % gradients.length];

    const row = document.createElement('div');
    row.className = 'chart-bar-row';
    row.innerHTML = `
      <div class="chart-label-info">
        <span class="chart-person-name">${person.name} <span style="font-weight:400; font-size:0.8rem; color:var(--text-secondary);">(${person.address})</span></span>
        <span class="chart-person-value">${person.value}${unit}</span>
      </div>
      <div class="chart-bar-container">
        <div class="chart-bar-fill" id="bar-${idx}" style="background: ${barGradient}"></div>
      </div>
    `;
    chartListEl.appendChild(row);

    // Trigger animation flow inside browsers
    setTimeout(() => {
      const fillBar = document.getElementById(`bar-${idx}`);
      if (fillBar) fillBar.style.width = `${percentage}%`;
    }, 50);
  });

  // Populate recommended place cards inside tabs
  const activeTabCategory = document.querySelector('.tab-btn.active').getAttribute('data-tab');
  renderRecommendations(activeTabCategory);
}

// Render dynamic local places recommendation data
function renderRecommendations(category) {
  const placesListEl = document.getElementById('places-list');
  placesListEl.innerHTML = '';

  const templates = RECOMMENDATION_TEMPLATES[category];
  const stationCleanName = currentMidpoint ? currentMidpoint.name.replace('역', '') : '중간';

  templates.forEach(place => {
    const formattedName = place.name.replace('{station}', stationCleanName);
    const searchUrl = `https://map.kakao.com/link/search/${encodeURIComponent(stationCleanName + ' ' + formattedName)}`;

    const card = document.createElement('div');
    card.className = 'place-card';
    card.innerHTML = `
      <div class="place-info-main">
        <div class="place-title-row">
          <span class="place-name">${formattedName}</span>
          <span class="place-rating"><i data-lucide="star" style="fill:var(--warning); width:12px; height:12px;"></i> ${place.rating}</span>
        </div>
        <p class="place-desc">${place.desc}</p>
        <div style="display:flex; gap:6px; margin-top:4px; flex-wrap:wrap;">
          ${place.tags.map(t => `<span style="font-size:0.7rem; color:var(--primary-color);">${t}</span>`).join('')}
        </div>
      </div>
      <div style="display:flex; flex-direction:column; align-items:flex-end; gap:8px;">
        <span class="place-badge-distance">${place.dist}</span>
        <a href="${searchUrl}" target="_blank" rel="noopener noreferrer" class="place-action-link">
          길찾기 <i data-lucide="chevron-right"></i>
        </a>
      </div>
    `;
    placesListEl.appendChild(card);
  });
  lucide.createIcons();
}

// Leaflet Map Rendering and routes connection layout
function initLeafletMap(party, midpoint) {
  // Create map instance if it doesn't exist
  if (!map) {
    map = L.map('map', {
      zoomControl: true,
      scrollWheelZoom: true
    }).setView([midpoint.lat, midpoint.lng], 12);

    // Load CartoDB Voyager tiles (premium styled, clean look)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 20
    }).addTo(map);

    markersGroup = L.featureGroup().addTo(map);
    pathGroup = L.featureGroup().addTo(map);
  } else {
    // Clear old map layers
    markersGroup.clearLayers();
    pathGroup.clearLayers();
  }

  // Create custom pulsing gold icon for midpoint
  const midMarkerHtml = `
    <div style="
      background: var(--primary-gradient);
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 3px solid #ffffff;
      box-shadow: 0 0 12px rgba(168, 85, 247, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      font-size: 10px;
      animation: pulse-marker 1.5s infinite;
    ">👑</div>
  `;
  
  // Marker pulse styling injected dynamically
  if (!document.getElementById('marker-pulse-style')) {
    const style = document.createElement('style');
    style.id = 'marker-pulse-style';
    style.innerHTML = `
      @keyframes pulse-marker {
        0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(168, 85, 247, 0.7); }
        70% { transform: scale(1.15); box-shadow: 0 0 0 10px rgba(168, 85, 247, 0); }
        100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(168, 85, 247, 0); }
      }
    `;
    document.head.appendChild(style);
  }

  const midpointIcon = L.divIcon({
    html: midMarkerHtml,
    className: 'custom-mid-marker',
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  });

  const midpointMarker = L.marker([midpoint.lat, midpoint.lng], { icon: midpointIcon })
    .bindPopup(`<strong>🏆 최적 중간지점: ${midpoint.name}</strong><br>${midpoint.lines.join(', ')}`)
    .addTo(markersGroup);

  // Add party markers and draw routes
  const bounds = [];
  bounds.push([midpoint.lat, midpoint.lng]);

  const colors = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#06b6d4', '#84cc16'];

  party.forEach((person, idx) => {
    bounds.push([person.lat, person.lng]);
    const themeColor = colors[idx % colors.length];

    // Person Marker Icon (Colored dot containing name initial)
    const initial = person.name.charAt(0);
    const personMarkerHtml = `
      <div style="
        background: ${themeColor};
        color: #ffffff;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 2px solid #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        font-size: 12px;
        box-shadow: 0 3px 8px rgba(0,0,0,0.3);
      ">${initial}</div>
    `;

    const personIcon = L.divIcon({
      html: personMarkerHtml,
      className: `custom-person-marker-${idx}`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });

    L.marker([person.lat, person.lng], { icon: personIcon })
      .bindPopup(`<strong>${person.name}의 출발지</strong><br>${person.address}`)
      .addTo(markersGroup);

    // Draw routing connecting path from person to midpoint
    const polyline = L.polyline([[person.lat, person.lng], [midpoint.lat, midpoint.lng]], {
      color: themeColor,
      weight: 3,
      dashArray: '8, 8',
      opacity: 0.8
    }).addTo(pathGroup);
  });

  // Fit view bounds to comfortably contain all starting and midpoint markers
  map.fitBounds(L.latLngBounds(bounds), {
    padding: [50, 50],
    maxZoom: 15
  });
}

// Build base64 url-sharing query string parameters
function generateShareUrl() {
  const modeVal = document.querySelector('input[name="search-mode"]:checked').value;
  
  const serialized = {
    m: modeVal,
    p: people.map(p => ({
      n: p.name,
      a: p.address,
      lat: p.lat,
      lng: p.lng
    }))
  };

  const jsonStr = JSON.stringify(serialized);
  const encoded = btoa(encodeURIComponent(jsonStr));
  
  // Combine with window origin
  return `${window.location.origin}${window.location.pathname}?state=${encoded}`;
}

// Copy URL link to Clipboard
function handleCopyLink() {
  const url = generateShareUrl();
  
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url)
      .then(() => {
        showToast('결과 공유 링크가 클립보드에 복사되었습니다!', 'success');
      })
      .catch(err => {
        console.error('Clipboard copy failed:', err);
        fallbackCopyText(url);
      });
  } else {
    fallbackCopyText(url);
  }
}

// Fallback Copy utility
function fallbackCopyText(text) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed'; // Avoid scrolling to bottom
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showToast('공유 링크가 클립보드에 복사되었습니다!', 'success');
  } catch (err) {
    showToast('링크 복사에 실패했습니다. 주소창을 수동 복사해주세요.', 'danger');
  }
  document.body.removeChild(textArea);
}

// Kakao Sharing Integration with Mobile Web Native Share fallback
function handleKakaoShare() {
  const url = generateShareUrl();
  const title = "우리 어디서 만나?";
  const desc = `최적의 중간 지점인 [${currentMidpoint ? currentMidpoint.name : '추천역'}]에서 만나요! 각자 소요 시간을 지금 확인해 보세요.`;

  // 1. If Kakao SDK is loaded and initialized, run native Kakao Link share
  if (window.Kakao && window.Kakao.isInitialized()) {
    window.Kakao.Share.sendDefault({
      objectType: 'feed',
      content: {
        title: title,
        description: desc,
        imageUrl: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80', // Beautiful stylized placeholder
        link: {
          mobileWebUrl: url,
          webUrl: url,
        },
      },
      buttons: [
        {
          title: '결과 확인하러 가기',
          link: {
            mobileWebUrl: url,
            webUrl: url,
          },
        },
      ],
    });
    showToast('카카오톡 공유창이 열립니다.', 'success');
  } else {
    // 2. Fallback: Trigger native mobile OS Web Share UI (Fantastic UX, no key required!)
    if (navigator.share) {
      navigator.share({
        title: title,
        text: desc,
        url: url
      })
      .then(() => showToast('결과가 공유되었습니다!', 'success'))
      .catch(err => {
        if (err.name !== 'AbortError') {
          handleCopyLink(); // If sharing fails or dismissed, fallback to copy clipboard
        }
      });
    } else {
      // 3. Desktop Fallback: Copy to clipboard
      handleCopyLink();
    }
  }
}

// Parse state from URL parameters
function parseUrlState() {
  const params = new URLSearchParams(window.location.search);
  const stateStr = params.get('state');
  if (!stateStr) return null;

  try {
    const decoded = decodeURIComponent(atob(stateStr));
    return JSON.parse(decoded);
  } catch (err) {
    console.error('URL parse failed:', err);
    return null;
  }
}

// Restore app state and trigger calculation automatically
function restoreAppState(state) {
  try {
    // Set Mode Radio Buttons
    const timeRadio = document.getElementById('mode-time');
    const distanceRadio = document.getElementById('mode-distance');
    
    if (state.m === 'distance') {
      distanceRadio.checked = true;
      timeRadio.checked = false;
    } else {
      timeRadio.checked = true;
      distanceRadio.checked = false;
    }

    // Clear and build input rows
    inputsListEl.innerHTML = '';
    people.length = 0;
    peopleCount = 0;

    state.p.forEach(person => {
      addPersonInput(person.n, person.a, person.lat, person.lng);
    });

    // Auto-calculate results
    setTimeout(() => {
      handleCalculate();
      showToast('공유받은 약속 계산 결과를 복원했습니다!', 'success');
    }, 450);

  } catch (err) {
    console.error('Restoring app state failed:', err);
    showToast('공유 정보 로딩 중 오류가 발생했습니다.', 'danger');
  }
}
