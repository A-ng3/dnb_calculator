console.log("%cT'espionnes la console ... bravo, officielement un(e) développeur/euse pro ! 🤓😇", 'font-size: 24px; font-weight: bold; color: white; background: #dd3737; padding: 8px 16px; border-radius: 6px;');

const slider = document.getElementById('slider');
const numInput = document.getElementById('numInput');
const result = document.getElementById('result');

function compute(average) {
  const cc = average * 0.4;
  const manque = 10 - cc;
  const minpreuves = manque / 0.6;
  return minpreuves;
}
const labels = [];
const curveData = [];
for (let m = 0; m <= 20; m += 0.5) {
  labels.push(m.toFixed(1));
  let val = compute(m);
  val = Math.max(0, Math.min(20, val));
  curveData.push(val);
}

const ctx = document.getElementById('chart').getContext('2d');
const chart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: labels,
    datasets: [
      {
        label: 'Note minimale aux épreuves',
        data: curveData,
        borderColor: '#378ADD',
        backgroundColor: 'rgba(55, 138, 221, 0.1)',
        fill: true,
        tension: 0.15,
        pointRadius: 0,
      },
      {
        label: 'Position actuelle',
        data: labels.map(() => null),
        borderColor: 'transparent',
        pointBackgroundColor: '#D85A30',
        pointRadius: 6,
        pointHoverRadius: 6,
        showLine: false,
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { intersect: false },
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: {
        title: { display: true, text: 'Moyenne annuelle' },
        ticks: { maxTicksLimit: 11 }
      },
      y: {
        title: { display: true, text: 'Note min. aux épreuves' },
        min: 0,
        max: 20
      }
    }
  }
});

function updateChartPoint(average) {
  const idx = Math.round(average / 0.5);
  const pointData = labels.map((_, i) => (i === idx ? curveData[i] : null));
  chart.data.datasets[1].data = pointData;
  chart.update('none');
}

function update(val) {
  const average = Math.max(0, Math.min(20, val));
  slider.value = average;
  numInput.value = average;
  const min = compute(average);
  result.textContent = min.toFixed(2) + ' / 20';
  updateChartPoint(average);
}

slider.addEventListener('input', () => update(parseFloat(slider.value)));
numInput.addEventListener('input', () => update(parseFloat(numInput.value) || 0));

update(15);