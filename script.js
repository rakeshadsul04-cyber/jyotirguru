const rashiData = [
  { name: 'मेष', symbol: '♈', nakshatra: 'अश्विनी' },
  { name: 'वृषभ', symbol: '♉', nakshatra: 'कृत्तिका' },
  { name: 'मिथुन', symbol: '♊', nakshatra: 'मृगशीर्ष' },
  { name: 'कर्क', symbol: '♋', nakshatra: 'पुनर्वसु' },
  { name: 'सिंह', symbol: '♌', nakshatra: 'मघा' },
  { name: 'कन्या', symbol: '♍', nakshatra: 'हस्त' },
  { name: 'तूळ', symbol: '♎', nakshatra: 'चित्रा' },
  { name: 'वृश्चिक', symbol: '♏', nakshatra: 'विशाखा' },
  { name: 'धनु', symbol: '♐', nakshatra: 'मूळ' },
  { name: 'मकर', symbol: '♑', nakshatra: 'उत्तराषाढा' },
  { name: 'कुंभ', symbol: '♒', nakshatra: 'श्रवण' },
  { name: 'मीन', symbol: '♓', nakshatra: 'उत्तराभाद्रपद' }
];

const remediesMap = {
  'मेष': ['रविवारी सूर्याला अर्घ्य द्या आणि तांब्याच्या भांड्यात पाणी उभे करा.', 'मंगळवारी मसूर डाळ दान करा आणि वडिलांचा आदर ठेवा.', 'लाल कापड किंवा गूळ गरजूंसाठी ठेवण्याचा प्रयत्न करा.'],
  'वृषभ': ['शुक्रवारी सफेद वस्तू किंवा दूध गरजू लोकांना द्या.', 'घरात सुगंधी गोष्टी ठेवा आणि पाण्याचे नळ बंद ठेवा.', 'माता-पिता आणि स्त्री-मातीचा आदर करा.'],
  'मिथुन': ['बुधवारी हिरव्या मूगाची डाळ कावळ्याला किंवा गरजू व्यक्तीला दान करा.', 'घरात हिरवे कापड ठेवा आणि नियमित पवित्रता राखा.', 'छोट्या मुलांना शिकवण्यास मदत करा.'],
  'कर्क': ['सोमवारी दूध किंवा पाण्याची सेवा करा.', 'चांदीच्या वस्तू पवित्र ठिकाणी ठेवा आणि मन शांत ठेवा.', 'पाण्याच्या प्राण्यांना अन्न किंवा नाणी अर्पण करा.'],
  'सिंह': ['रविवारी तांब्यात पाणी भरून सूर्याला अर्घ्य द्या.', 'नातेवाईक आणि वडिलांचा सन्मान करा.', 'वडाच्या झाडाची पूजा करा आणि पिवळ्या गोड पदार्थाचे दान करा.'],
  'कन्या': ['बुधवारी हिरवे कापड किंवा मूग दान करा.', 'गरीब मुलींच्या शिक्षणात मदत करा.', 'स्वच्छता कायम ठेवा आणि सात्विक आहार घ्या.'],
  'तूळ': ['शुक्रवारी स्वच्छता आणि सौभाग्यवर्धक वस्तूंचे दान करा.', 'स्त्रियांचा आदर करा आणि स्वतःवर अनावश्यक खर्च टाळा.', 'किराणा गरजूंसाठी देणगी स्वरूपात द्या.'],
  'वृश्चिक': ['मंगळवारी लाल मसूर किंवा गुड दान करा.', 'भावांशी प्रेमाने वागा आणि वैर टाळा.', 'शिवलिंगावर कच्चे दूध अर्पण करा.'],
  'धनु': ['गुरुवारी हळद किंवा पिवळे वस्त्र दान करा.', 'गुरुजन आणि शिक्षकांचा आदर करा.', 'नित्य सत्य बोलण्याचा आणि तळमळ कमी करण्याचा प्रयत्न करा.'],
  'मकर': ['शनिवारी काळ्या तीळ किंवा तेलाची सेवा करा.', 'गरजू कामगारांना अन्न व वस्त्र दान करा.', 'पाककर्म करताना स्वच्छता आणि नियम पाळा.'],
  'कुंभ': ['शनिवारी लोखंडी वस्तू किंवा काळी उडीद दान करा.', 'अपंगांना मदत करा आणि सामाजिक सेवा करा.', 'काळ्या कुत्र्याला अन्न घाला.'],
  'मीन': ['गुरुवारी पिवळे कापड किंवा बेसनाचे दान करा.', 'नदी वा मंदिरात पवित्रता जपून सेवा करा.', 'अन्नदान करा आणि भावंडांना शुभ आशीर्वाद द्या.']
};

const planets = [
  ['सू', 'सूर्य', '१ बा'],
  ['चं', 'चंद्र', '५ बा'],
  ['मं', 'मंगळ', '३ बा'],
  ['बु', 'बुध', '११ बा'],
  ['गु', 'गुरु', '९ बा'],
  ['शु', 'शुक्र', '१० बा'],
  ['श', 'शनि', '२ बा']
];

function getRashi(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(date.getTime())) return rashiData[4];
  const month = date.getMonth() + 1;
  const day = date.getDate();
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return rashiData[0];
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return rashiData[1];
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return rashiData[2];
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return rashiData[3];
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return rashiData[4];
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return rashiData[5];
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return rashiData[6];
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return rashiData[7];
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return rashiData[8];
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return rashiData[9];
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return rashiData[10];
  return rashiData[11];
}

function buildChart(rashi) {
  const chart = document.getElementById('kundliChart');
  chart.innerHTML = '';
  const rashiIndex = rashiData.findIndex(item => item.name === rashi.name);
  for (let house = 1; house <= 12; house++) {
    const signIndex = (rashiIndex + house - 1) % 12;
    const sign = rashiData[signIndex];
    const houseEl = document.createElement('div');
    houseEl.className = `house${house === 1 ? ' ascendant' : ''}`;
    let planetText = '';
    if (house === 1) planetText = 'सू+गु';
    if (house === 4) planetText = 'चं';
    if (house === 7) planetText = 'शु';
    if (house === 10) planetText = 'श';
    houseEl.innerHTML = `<strong>${house}</strong><span>${planetText}</span><small>${sign.symbol}</small>`;
    houseEl.tabIndex = 0;
    houseEl.title = `${house} भावाची सविस्तर माहिती`;
    houseEl.addEventListener('click', () => showHouseDetails(house, sign));
    houseEl.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        showHouseDetails(house, sign);
      }
    });
    chart.appendChild(houseEl);
  }
}

function renderRemedies(rashiName) {
  const list = document.getElementById('remedies');
  list.innerHTML = remediesMap[rashiName].map((item, index) =>
    `<div class="remedy-item"><b>${index + 1}</b><span>${item}</span></div>`
  ).join('');
}

function renderPlanetData() {
  document.getElementById('planetStrip').innerHTML = planets.map(([symbol, name, house]) =>
    `<button type="button" class="planet" data-planet="${name}" title="${name}ची सविस्तर माहिती"><b>${symbol}</b><strong>${name}</strong><span>${house}</span></button>`
  ).join('');

  document.getElementById('planetGrid').innerHTML = planets.map(([symbol, name, house]) =>
    `<button type="button" class="planet-detail" data-planet="${name}"><strong>${symbol}  ${name}</strong><p>${house} भावात स्थित<br>योग्य आणि प्रभावी दशा</p></button>`
  ).join('');

  document.querySelectorAll('[data-planet]').forEach(item => {
    item.addEventListener('click', () => showPlanetDetails(item.dataset.planet));
  });
}

function generateKundli(event) {
  if (event) event.preventEvent?.();
  event?.preventDefault();
  const name = document.getElementById('name').value.trim();
  const dob = document.getElementById('dob').value;
  const tob = document.getElementById('tob').value;
  const pob = document.getElementById('pob').value.trim();
  const error = document.getElementById('formError');

  if (!name || !dob || !tob || !pob) {
    error.textContent = 'कृपया सर्व जन्म तपशील भरा.';
    return;
  }
  error.textContent = '';

  const rashi = getRashi(dob);
  document.getElementById('reportTitle').textContent = `${name}ची कुंडली`;
  document.getElementById('rashiName').textContent = rashi.name;
  document.getElementById('rashiIcon').textContent = rashi.symbol;
  document.getElementById('nakshatraName').textContent = rashi.nakshatra;
  const fortune = Math.max(1, ((new Date(dob).getDate() + (new Date(dob).getMonth() + 1)) % 9) || 9);
  document.getElementById('fortuneNumber').textContent = ['०','१','२','३','४','५','६','७','८','९'][fortune] || fortune;
  buildChart(rashi);
  renderRemedies(rashi.name);
  renderPlanetData();
}

document.getElementById('kundliForm').addEventListener('submit', generateKundli);

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(item => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    document.getElementById(`${tab.dataset.tab}Panel`).classList.add('active');
  });
});

document.getElementById('shareButton').addEventListener('click', async () => {
  const title = document.getElementById('reportTitle').textContent;
  if (navigator.share) {
    await navigator.share({ title, text: `${title} - ज्योति गुरु` }).catch(() => {});
  } else if (navigator.clipboard) {
    await navigator.clipboard.writeText(`${title} - ज्योति गुरु`);
  }
});

const planetDetails = {
  'सूर्य': { effect: 'प्राधान्य, नेतृत्व, पिता आणि सरकारी कार्यांवर प्रभाव.', remedy: 'रविवारी सकाळी सूर्याला अर्घ्य द्या; तांब्याच्या भांड्यातील पाण्यात गूळ व लाल फुल टाकू शकता.' },
  'चंद्र': { effect: 'मन, माता, भावना, आरोग्य आणि प्रसिद्धीवर प्रभाव.', remedy: 'सोमवारी दूध किंवा पाण्याची गरजू व्यक्तीला मदत करा; उभ्या पाण्यात दुधाचा अंश अर्पण करू नका.' },
  'मंगळ': { effect: 'शौर्य, धाडस, जमीन-जमेला आणि भावंडांवर प्रभाव.', remedy: 'मंगळवारी मसूर डाळ किंवा लाल वस्तूची गरजवंतांना दान करा; अनावश्यक वाद टाळा.' },
  'बुध': { effect: 'बुद्धी, संवाद, व्यापार आणि शिक्षणावर प्रभाव.', remedy: 'बुधवारी हिरव्या मूगाची डाळ किंवा हिरवे वस्त्र दान करा; छोट्या मुलांना शिकवण्यास मदत करा.' },
  'गुरु': { effect: 'ज्ञान, भाग्य, संतान, धर्म आणि गुरुजनांवर प्रभाव.', remedy: 'गुरुवारी पिवळे वस्त्र किंवा हळदीचा दान करा; गुरुजन व वडिलांचा आदर ठेवा.' },
  'शुक्र': { effect: 'संपत्ती, सौंदर्य, वाहन, विवाह आणि सुखावर प्रभाव.', remedy: 'शुक्रवारी सफेद वस्तू, अन्न किंवा दूध गरजू स्त्रीला द्या; पत्नीचा सन्मान ठेवा.' },
  'शनि': { effect: 'सेवा, कर्म, विलंब, न्याय आणि शिस्तीवर प्रभाव.', remedy: 'शनिवारी काळ्या तीळाची किंवा तेलाची सेवा करा; कामगार, निराधार आणि वृद्धांची मदत करा.' }
};

const houseDetails = [
  'लग्न — स्वतःचे व्यक्तिमत्त्व, आरोग्य आणि आयुष्याची दिशा.',
  'धन भाव — बचत, परिवार, कौटुंबिक आर्थिक स्थिती.',
  'सहोदर भाव — धाडस, लिखाण, बंधु-भगिनी व कौशल्य.',
  'मातृ भाव — घर, वाहन, सुख आणि मातृपक्ष.',
  'संतान भाव — संतान, बुद्धी, सर्जनशीलता आणि प्रेम.',
  'रोग भाव — आरोग्य, शत्रू, कर्ज आणि नोकरीतील स्पर्धा.',
  'दाम्पत्य भाव — विवाह, सहकारी आणि सार्वजनिक संबंध.',
  'अष्टम भाव — आयुष्यातील बदल, गुप्त ज्ञान आणि दीर्घकालीन योग.',
  'भाग्य भाव — धर्म, भाग्य, गुरुकृपा आणि उच्च शिक्षण.',
  'कर्म भाव — कारकीर्द, प्रतिष्ठा आणि सरकारी काम.',
  'लाभ भाव — उत्पन्न, इच्छा पूर्ती आणि मित्रमंडळी.',
  'व्यय भाव — खर्च, प्रवास, विलगीकरण आणि आध्यात्मिकता.'
];

function showPlanetDetails(name) {
  const detail = planetDetails[name];
  if (!detail) return;
  const chatBox = document.getElementById('chatBox');
  chatBox.innerHTML += `<div class="bot-message"><strong>${name} — सविस्तर फल</strong><br>${detail.effect}<br><b>लाल किताब उपाय:</b> ${detail.remedy}</div>`;
  chatBox.scrollTop = chatBox.scrollHeight;

  document.querySelectorAll('.tab').forEach(tab => {
    tab.classList.remove('active');
    tab.setAttribute('aria-selected', 'false');
  });
  document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
  const remediesTab = document.querySelector('[data-tab="remedies"]');
  remediesTab.classList.add('active');
  remediesTab.setAttribute('aria-selected', 'true');
  document.getElementById('remediesPanel').classList.add('active');
  document.getElementById('chat').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function showHouseDetails(house, sign) {
  const chatBox = document.getElementById('chatBox');
  chatBox.innerHTML += `<div class="bot-message"><strong>${house} भाव — ${sign.name}</strong><br>${houseDetails[house - 1]}<br><b>उपाय:</b> या भावाशी संबंधित व्यक्ती, वस्तू किंवा मूल्याचे पूज्यभावाने पालन करा आणि नियमित दान करा.</div>`;
  chatBox.scrollTop = chatBox.scrollHeight;
  document.getElementById('chat').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function sendChat(text) {
  const message = text.trim();
  if (!message) return;
  const chatBox = document.getElementById('chatBox');
  chatBox.innerHTML += `<div class="user-message">${escapeHtml(message)}</div>`;
  document.getElementById('userMessage').value = '';

  const rashiName = document.getElementById('rashiName').textContent;
  let reply;
  if (message.includes('उपाय')) {
    reply = `${rashiName} राशीसाठी आजचा लाल किताब उपाय: नियमित अन्नदान करा आणि सूर्याला जल अर्पण करा.`;
  } else if (message.includes('ग्रह')) {
    reply = 'सध्या सूर्य आणि गुरु यांचे प्रभाव शुभ वत्स आहे. निर्णयक्षमतेत भर पडू शकते.';
  } else {
    reply = 'तुमची कुंडलीसाठी जन्म तारीख, वेळ आणि ठिकाणावरून अधिक अचूक दिशा देता येईल. शांत मनाने सत्य मार्ग स्वीकारा.';
  }
  window.setTimeout(() => {
    chatBox.innerHTML += `<div class="bot-message">${reply}</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 350);
}

function escapeHtml(value) {
  const div = document.createElement('div');
  div.textContent = value;
  return div.innerHTML;
}

document.getElementById('chatForm').addEventListener('submit', event => {
  event.preventDefault();
  sendChat(document.getElementById('userMessage').value);
});

document.querySelectorAll('[data-question]').forEach(button => {
  button.addEventListener('click', () => sendChat(button.dataset.question));
});

document.getElementById('chatReset').addEventListener('click', () => {
  document.getElementById('chatBox').innerHTML = '<div class="bot-message">नमस्कार! कुंडली किंवा लाल किताब उपायांबद्दल मी तुम्हाला मार्गदर्शन करू शकतो.</div>';
});

generateKundli();
