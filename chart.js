

function showChart() {
 if (PREVIOUSCHART) {
    PREVIOUSCHART.destroy();
  }
  PREVIOUSCHART = new Chart(
    document.getElementById('runChart'),
    {
      type: 'bar',
      data: {
        labels: DRIVES.map(row =>Math.floor(row.duration.toFixed(2)/60) + " minutes"),
        datasets: [
          {
            label: 'Acquisitions by year',
            data: DRIVES.map(row => row.distance.toFixed(2)),
          }
        ]
      }
    }
  );
}