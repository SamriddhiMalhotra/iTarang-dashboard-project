// ----------- FILE PATHS -----------
const files = [
  "data/data1.json",
  "data/data2.json",
  "data/data3.json",
  "data/data4.json",
  "data/data5.json"
];

// ----------- fetch/LOAD ALL FILES -----------
Promise.all(files.map(file => fetch(file).then(res => res.json())))
.then(results => {

  let allData = [];

  // ----------- MERGE ALL FILE DATA -----------
  results.forEach(file => {
    allData = allData.concat(file[0].json.data);
  });

  // -----------DATA SORT BY TIME -----------
  allData.sort((a, b) => a.time - b.time);

  // ----------- SAMPLE LARGE DATA -----------
  const step = Math.floor(allData.length / 100); // dynamic sampling
  const sampledData = allData.filter((item, index) => index % step === 0);

  // ----------- CREATE CHARTS -----------
  createCharts(sampledData);

  // ----------- DISPLAY LATEST VALUES -----------
  const latest = allData[allData.length - 1];

  document.getElementById("soc").innerText = latest.soc + "%";
  document.getElementById("soh").innerText = latest.soh + "%";
  document.getElementById("voltage").innerText = latest.battery_voltage + " V";
  document.getElementById("current").innerText = latest.current + " A";
  document.getElementById("temp").innerText =
    latest.battery_temp === null ? "N/A" : latest.battery_temp + " °C";
  document.getElementById("cycles").innerText = latest.charge_cycle;

  document.getElementById("lastUpdated").innerText =
  "Updated: " + new Date(latest.time).toLocaleTimeString();

})
.catch(error => {
  console.error("Error loading JSON files:", error);
});

// ----------- CREATE CHARTS FUNCTION -----------
function createCharts(data){

  const labels = data.map(d =>
    new Date(d.time).toLocaleTimeString()
  );

  const socValues = data.map(d => d.soc);
  const voltageValues = data.map(d => d.battery_voltage);

  createSOCChart(labels, socValues);
  createVoltageChart(labels, voltageValues);
}


// ----------- SOC CHART -----------
function createSOCChart(labels, data){

  new Chart(document.getElementById("socChart"),{

    type:"line",

    data:{
      labels:labels,
      datasets:[{
        label:"SOC %",
        data:data,
        borderColor:"#7380ec",
        borderWidth:2,
        pointRadius:0,
        tension:0.3,
        fill:false
      }]
    }

  });
}


// ----------- VOLTAGE CHART -----------
function createVoltageChart(labels, data){

  new Chart(document.getElementById("voltageChart"),{

    type:"line",

    data:{
      labels:labels,
      datasets:[{
        label:"Battery Voltage",
        data:data,
        borderColor:"#41f1b6",
        borderWidth:2,
        pointRadius:0,
        tension:0.3,
        fill:false
      }]
    },

  });
}
/*-------------sidebar menu open and close----------------*/
const sideMenu=document.querySelector('aside');
const menuBtn=document.querySelector('#menu_bar');
const closeBtn=document.querySelector('#close_btn');

const themeToggler=document.querySelector('.theme-toggler');

menuBtn.addEventListener('click', () => {
  sideMenu.classList.add('active');
});

closeBtn.addEventListener('click', () => {
  sideMenu.classList.remove('active');
});

/*-----light and dark theme---------------------*/

document.addEventListener('DOMContentLoaded', () => {
  const themeToggler = document.querySelector('.theme-toggler');

  if (themeToggler) {
    themeToggler.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme-variables');

      const icons = themeToggler.querySelectorAll('img');
      icons.forEach(icon => icon.classList.toggle('active'));
    });
  }
});

