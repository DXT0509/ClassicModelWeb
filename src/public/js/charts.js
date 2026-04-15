// charts.js
// Lấy dữ liệu doanh thu theo tháng từ API và vẽ biểu đồ

document.addEventListener('DOMContentLoaded', async () => {
  const canvas = document.getElementById('salesByMonthChart');
  if (!canvas) return;

  try {
    const res = await fetch('/stats/api/sales-by-month');
    const json = await res.json();
    const data = json.data || [];

    const labels = data.map((r) => r.month);
    const values = data.map((r) => r.revenue);

    // eslint-disable-next-line no-undef
    new Chart(canvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Doanh thu',
            data: values,
            backgroundColor: 'rgba(37, 99, 235, 0.6)',
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'top' },
        },
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    });
  } catch (err) {
    console.error('Không thể tải dữ liệu biểu đồ', err);
  }
});
