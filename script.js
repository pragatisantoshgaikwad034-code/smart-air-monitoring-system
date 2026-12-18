const $ = (id) => document.getElementById(id);

function getStatus(aqi) {
  if (aqi <= 50) return ["Good air quality", "Conditions look comfortable in this sample reading."];
  if (aqi <= 100) return ["Moderate air quality", "Some readings are elevated. Keep monitoring conditions."];
  return ["Needs attention", "The sample reading is high. Check the surrounding environment."];
}

function drawChart(values) {
  const chart = $("chartBars");
  chart.innerHTML = "";
  values.forEach((value) => {
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.height = Math.max(8, Math.min(100, value)) + "%";
    bar.title = "Simulated reading: " + value;
    chart.appendChild(bar);
  });
}

function refreshReadings() {
  // These are sample values for a classroom website demonstration.
  const air = Math.floor(25 + Math.random() * 105);
  const co = Math.floor(10 + Math.random() * 70);
  const temp = (24 + Math.random() * 9).toFixed(1);
  const status = getStatus(air);

  $("mq135").textContent = air;
  $("mq7").textContent = co;
  $("temp").textContent = temp;
  $("aqiValue").textContent = air;
  $("overallStatus").textContent = status[0];
  $("statusText").textContent = status[1];
  $("mqBar").style.width = Math.min(100, air) + "%";
  $("coBar").style.width = Math.min(100, co) + "%";
  $("tempBar").style.width = Math.min(100, Number(temp) * 2) + "%";
  $("updatedAt").textContent = new Date().toLocaleTimeString();
  drawChart(Array.from({length: 9}, () => 15 + Math.random() * 85));
}

$("refreshBtn").addEventListener("click", refreshReadings);
refreshReadings();
