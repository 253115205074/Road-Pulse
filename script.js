const JUNCTIONS = [

  {
    id:"anna_nagar",
    name:"Anna Nagar Junction",
    lat:13.0850,
    lng:80.2101
  },

  {
    id:"t_nagar",
    name:"T Nagar Junction",
    lat:13.0418,
    lng:80.2341
  },

  {
    id:"guindy",
    name:"Guindy Junction",
    lat:13.0067,
    lng:80.2206
  },

  {
    id:"velachery",
    name:"Velachery Junction",
    lat:12.9791,
    lng:80.2183
  },

  {
    id:"adyar",
    name:"Adyar Junction",
    lat:13.0012,
    lng:80.2565
  }

];


const RULES = {

  accident:{
    label:"🚨 Accident",
    reason:"Accident reported",
    severity:3,
    confidence:91,
    action:"Divert through Route B",
    decayMs:45000,
    btnClass:"active-red"
  },

  blocked:{
    label:"🚧 Road Blocked",
    reason:"Road blocked",
    severity:3,
    confidence:88,
    action:"Use alternate route via ring road",
    decayMs:45000,
    btnClass:"active-red"
  },

  signal:{
    label:"🚦 Signal Delay",
    reason:"Signal delay",
    severity:2,
    confidence:75,
    action:"Minor delay expected, adjust timing",
    decayMs:30000,
    btnClass:"active-amber"
  },

  clear:{
    label:"🟢 Clear",
    reason:"Road clear",
    severity:1,
    confidence:95,
    action:"Proceed normally",
    decayMs:20000,
    btnClass:"active-green"
  }

};


const state = {};

JUNCTIONS.forEach(j => {
  state[j.id] = null;
});


let selectedIssueType = "accident";

let map;

let markers = {};

let reportHistory = [];


/* =========================
   CONTROLS
========================= */

function initControls(){

  const junctionSelect =
    document.getElementById("junctionSelect");


  JUNCTIONS.forEach(j => {

    const option =
      document.createElement("option");

    option.value = j.id;

    option.textContent = j.name;

    junctionSelect.appendChild(option);

  });


  const issueButtons =
    document.getElementById("issueButtons");


  Object.keys(RULES).forEach(type => {

    const btn =
      document.createElement("button");

    btn.textContent =
      RULES[type].label;

    btn.dataset.type = type;


    if(type === selectedIssueType){

      btn.classList.add(
        RULES[type].btnClass
      );

    }


    btn.addEventListener("click",() => {

      selectedIssueType = type;


      document
        .querySelectorAll("#issueButtons button")
        .forEach(button => {

          button.classList.remove(
            "active-red",
            "active-amber",
            "active-green"
          );

        });


      btn.classList.add(
        RULES[type].btnClass
      );

    });


    issueButtons.appendChild(btn);

  });


  document
    .getElementById("submitBtn")
    .addEventListener(
      "click",
      submitReport
    );


  document
    .getElementById("resetBtn")
    .addEventListener(
      "click",
      resetAll
    );

}


/* =========================
   SUBMIT REPORT
========================= */

function submitReport(){

  const junctionId =
    document.getElementById(
      "junctionSelect"
    ).value;


  const junction =
    JUNCTIONS.find(
      j => j.id === junctionId
    );


  const timestamp =
    Date.now();


  state[junctionId] = {

    type:selectedIssueType,

    timestamp:timestamp

  };


  reportHistory.unshift({

    junctionId:junctionId,

    junctionName:junction.name,

    type:selectedIssueType,

    timestamp:timestamp

  });


  // Keep only latest 8 reports

  reportHistory =
    reportHistory.slice(0,8);


  render();

}


/* =========================
   RESET
========================= */

function resetAll(){

  JUNCTIONS.forEach(j => {

    state[j.id] = null;

  });


  reportHistory = [];


  render();

}


/* =========================
   DECAY SYSTEM
========================= */

function applyDecay(){

  const now = Date.now();


  JUNCTIONS.forEach(j => {

    const s = state[j.id];


    if(s){

      const rule =
        RULES[s.type];


      if(
        now - s.timestamp >
        rule.decayMs
      ){

        state[j.id] = null;

      }

    }

  });

}


/* =========================
   TIME AGO
========================= */

function timeAgo(ts){

  const diffSec =
    Math.max(
      0,
      Math.floor(
        (Date.now() - ts) / 1000
      )
    );


  if(diffSec < 60){

    return `${diffSec} sec ago`;

  }


  const min =
    Math.floor(diffSec / 60);


  return `${min} min ago`;

}


/* =========================
   DASHBOARD
========================= */

function renderDashboard(){

  const dash =
    document.getElementById(
      "dashboard"
    );


  dash.innerHTML = "";


  JUNCTIONS.forEach(j => {

    const s =
      state[j.id];


    const rule =
      s ? RULES[s.type] : null;


    const severity =
      rule
        ? rule.severity
        : 1;


    let statusText;


    if(severity === 3){

      statusText =
        "🔴 Heavy Traffic";

    }

    else if(severity === 2){

      statusText =
        "🟡 Moderate Traffic";

    }

    else{

      statusText =
        "🟢 Normal Traffic";

    }


    const card =
      document.createElement("div");


    card.className =
      `card sev-${severity}`;


    card.innerHTML = `

      <div class="card-top">

        <div class="card-name">
          📍 ${j.name}
        </div>

        <div class="card-time">
          ${
            s
              ? timeAgo(s.timestamp)
              : "no recent report"
          }
        </div>

      </div>


      <div class="card-status">
        ${statusText}
      </div>


      <div class="card-row">
        <b>Why:</b>
        ${
          rule
            ? rule.reason
            : "No incidents reported"
        }
      </div>


      <div class="card-row">
        <b>Confidence:</b>
        ${
          rule
            ? rule.confidence
            : 95
        }%
      </div>


      <div class="card-row">
        <b>Recommended:</b>
        ${
          rule
            ? rule.action
            : "Proceed normally"
        }
      </div>


      <div class="confidence-bar">

        <div
          class="confidence-fill"
          style="
            width:${
              rule
                ? rule.confidence
                : 95
            }%;
          "
        ></div>

      </div>

    `;


    dash.appendChild(card);


    updateMarker(
      j,
      severity
    );

  });

}


/* =========================
   CITY SUMMARY
========================= */

function renderSummary(){

  let heavy = 0;

  let moderate = 0;

  let normal = 0;


  JUNCTIONS.forEach(j => {

    const s =
      state[j.id];


    if(!s){

      normal++;

      return;

    }


    const severity =
      RULES[s.type].severity;


    if(severity === 3){

      heavy++;

    }

    else if(severity === 2){

      moderate++;

    }

    else{

      normal++;

    }

  });


  document.getElementById(
    "heavyCount"
  ).textContent = heavy;


  document.getElementById(
    "moderateCount"
  ).textContent = moderate;


  document.getElementById(
    "normalCount"
  ).textContent = normal;


  const cityStatus =
    document.getElementById(
      "cityStatus"
    );


  if(heavy >= 2){

    cityStatus.textContent =
      "🔴 High congestion detected across multiple junctions";

    cityStatus.style.color =
      "var(--red)";

    cityStatus.style.background =
      "#fff0f1";

  }

  else if(heavy === 1){

    cityStatus.textContent =
      "🟡 Traffic disruption detected at one junction";

    cityStatus.style.color =
      "var(--amber)";

    cityStatus.style.background =
      "#fff8e8";

  }

  else if(moderate >= 1){

    cityStatus.textContent =
      "🟡 Minor traffic delays detected";

    cityStatus.style.color =
      "var(--amber)";

    cityStatus.style.background =
      "#fff8e8";

  }

  else{

    cityStatus.textContent =
      "🟢 Traffic conditions are normal";

    cityStatus.style.color =
      "var(--green)";

    cityStatus.style.background =
      "#f4fff9";

  }

}


/* =========================
   RECENT REPORTS
========================= */

function renderRecentReports(){

  const container =
    document.getElementById(
      "recentReports"
    );


  container.innerHTML = "";


  if(reportHistory.length === 0){

    container.innerHTML = `
      <div class="empty-report">
        No reports yet
      </div>
    `;

    return;

  }


  reportHistory
    .slice(0,5)
    .forEach(report => {

      const rule =
        RULES[report.type];


      const item =
        document.createElement("div");


      item.className =
        "report-item";


      item.innerHTML = `

        <div class="report-main">

          <div class="report-title">
            ${rule.label}
          </div>

          <div class="report-location">
            📍 ${report.junctionName}
          </div>

        </div>


        <div class="report-time">
          ${timeAgo(report.timestamp)}
        </div>

      `;


      container.appendChild(item);

    });

}


/* =========================
   MAIN RENDER
========================= */

function render(){

  renderDashboard();

  renderSummary();

  renderRecentReports();

}


/* =========================
   MAP
========================= */

function initMap(){

  map =
    L.map("map",{
      zoomControl:true
    })
    .setView(
      [13.02,80.23],
      12
    );


  L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {

      attribution:
        "&copy; OpenStreetMap contributors",

      maxZoom:18

    }
  ).addTo(map);


  JUNCTIONS.forEach(j => {

    const marker =
      L.circleMarker(
        [j.lat,j.lng],
        {

          radius:10,

          color:"#2fb787",

          fillColor:"#2fb787",

          fillOpacity:.9,

          weight:2

        }
      ).addTo(map);


    marker.bindPopup(`

      <b>${j.name}</b><br>

      🟢 Normal Traffic<br>

      No recent incident

    `);


    markers[j.id] =
      marker;

  });

}


/* =========================
   MARKER UPDATE
========================= */

function updateMarker(
  j,
  severity
){

  const colorMap = {

    3:"#e63946",

    2:"#f4a300",

    1:"#2fb787"

  };


  const color =
    colorMap[severity];


  const marker =
    markers[j.id];


  if(marker){

    marker.setStyle({

      color:color,

      fillColor:color

    });


    const s =
      state[j.id];


    const rule =
      s
        ? RULES[s.type]
        : null;


    marker.bindPopup(`

      <b>${j.name}</b><br><br>

      ${
        severity === 3
          ? "🔴 Heavy Traffic"
          : severity === 2
          ? "🟡 Moderate Traffic"
          : "🟢 Normal Traffic"
      }

      <br><br>

      <b>Why:</b>
      ${
        rule
          ? rule.reason
          : "No incidents reported"
      }

      <br>

      <b>Confidence:</b>
      ${
        rule
          ? rule.confidence
          : 95
      }%

      <br><br>

      <b>Suggested:</b>
      ${
        rule
          ? rule.action
          : "Proceed normally"
      }

    `);

  }

}


/* =========================
   AUTO UPDATE
========================= */

function tick(){

  applyDecay();

  render();

}


/* =========================
   START APP
========================= */

window.addEventListener(
  "load",
  () => {

    initControls();

    initMap();

    render();

    setInterval(
      tick,
      5000
    );

  }
);
