// chatbot.js
// Chat mini giúp người dùng hỏi nhanh về số liệu từ REST API

document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.querySelector('.chat-toggle');
  const panel = document.querySelector('.chat-panel');
  const closeBtn = document.querySelector('.chat-close');
  const messagesEl = document.getElementById('chat-messages');
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');

  if (!toggleBtn || !panel || !messagesEl || !form || !input) return;

  const scrollToBottom = () => {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  const addMessage = (text, from = 'bot') => {
    const wrapper = document.createElement('div');
    wrapper.className = `chat-message chat-message-${from}`;

    const bubble = document.createElement('div');
    bubble.className = 'chat-message-text';
    bubble.textContent = text;

    wrapper.appendChild(bubble);
    messagesEl.appendChild(wrapper);
    scrollToBottom();
  };

  const setLoading = (isLoading) => {
    let loadingEl = messagesEl.querySelector('.chat-message-loading');
    if (isLoading) {
      if (!loadingEl) {
        loadingEl = document.createElement('div');
        loadingEl.className = 'chat-message chat-message-bot chat-message-loading';
        const bubble = document.createElement('div');
        bubble.className = 'chat-message-text';
        bubble.textContent = 'Đang phân tích...';
        loadingEl.appendChild(bubble);
        messagesEl.appendChild(loadingEl);
      }
    } else if (loadingEl) {
      loadingEl.remove();
    }
    scrollToBottom();
  };

  const fetchJson = async (url) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Request failed');
    return res.json();
  };

  const answerTopCustomer = async () => {
    const json = await fetchJson('/api/stats/customers');
    const rows = json.rows || [];
    if (!rows.length) return 'Không tìm thấy dữ liệu khách hàng.';
    const top = rows[0];
    const revenue = Number(top.revenue || 0).toLocaleString('vi-VN');
    return `Khách hàng doanh thu cao nhất là ${top.customerName} (Mã ${top.customerNumber}) với doanh thu khoảng ${revenue}.`;
  };

  const answerTopProduct = async () => {
    const json = await fetchJson('/api/stats/products');
    const rows = json.rows || [];
    if (!rows.length) return 'Không tìm thấy dữ liệu sản phẩm.';
    const top = rows[0];
    const revenue = Number(top.revenue || 0).toLocaleString('vi-VN');
    return `Sản phẩm doanh thu cao nhất là ${top.productName} (Mã ${top.productCode}) với doanh thu khoảng ${revenue}.`;
  };

  const answerTodayRevenue = async () => {
    const today = new Date().toISOString().slice(0, 10);
    const json = await fetchJson(`/api/stats/time?fromDate=${today}&toDate=${today}`);
    const rows = json.rows || [];
    const total = rows.reduce((sum, r) => sum + (Number(r.revenue) || 0), 0);
    if (!total) return 'Hôm nay chưa ghi nhận doanh thu nào hoặc dữ liệu trống.';
    return `Tổng doanh thu hôm nay (${today}) khoảng ${total.toLocaleString('vi-VN')}.`;
  };

  const answerRevenueInRange = async (text) => {
    const matches = text.match(/\d{4}-\d{2}-\d{2}/g);
    if (!matches || matches.length < 2) {
      return null;
    }
    const [fromDate, toDate] = matches;
    const json = await fetchJson(`/api/stats/time?fromDate=${fromDate}&toDate=${toDate}`);
    const rows = json.rows || [];
    const total = rows.reduce((sum, r) => sum + (Number(r.revenue) || 0), 0);
    return `Tổng doanh thu từ ${fromDate} đến ${toDate} là khoảng ${total.toLocaleString('vi-VN')}.`;
  };

  const handleQuery = async (rawText) => {
    const text = rawText.trim();
    if (!text) return;

    const lower = text.toLowerCase();

    // Ưu tiên: khoảng ngày cụ thể dạng 2023-01-01 2023-12-31
    const rangeAnswer = await answerRevenueInRange(lower);
    if (rangeAnswer) return rangeAnswer;

    if (lower.includes('khách hàng') && (lower.includes('cao nhất') || lower.includes('nhiều nhất'))) {
      return answerTopCustomer();
    }

    if (
      (lower.includes('sản phẩm') || lower.includes('mặt hàng')) &&
      (lower.includes('cao nhất') || lower.includes('bán chạy') || lower.includes('nhiều nhất'))
    ) {
      return answerTopProduct();
    }

    if (lower.includes('hôm nay') && lower.includes('doanh thu')) {
      return answerTodayRevenue();
    }

    return (
      'Hiện tại mình hỗ trợ một số câu hỏi như:\n' +
      '- Khách hàng doanh thu cao nhất\n' +
      '- Sản phẩm doanh thu cao nhất\n' +
      '- Doanh thu hôm nay\n' +
      '- Tổng doanh thu từ 2023-01-01 đến 2023-12-31'
    );
  };

  toggleBtn.addEventListener('click', () => {
    panel.classList.toggle('open');
  });

  closeBtn.addEventListener('click', () => {
    panel.classList.remove('open');
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    input.value = '';

    try {
      setLoading(true);
      const answer = await handleQuery(text);
      setLoading(false);
      if (answer) addMessage(answer, 'bot');
    } catch (err) {
      console.error(err);
      setLoading(false);
      addMessage('Xin lỗi, hiện tại không truy vấn được dữ liệu. Bạn thử lại sau nhé.', 'bot');
    }
  });

  // Gợi ý nút nhanh
  messagesEl.addEventListener('click', async (e) => {
    const target = e.target;
    if (!(target instanceof HTMLButtonElement)) return;
    const intent = target.getAttribute('data-intent');
    if (!intent) return;

    let questionText = '';
    if (intent === 'topCustomer') questionText = 'Khách hàng doanh thu cao nhất';
    if (intent === 'topProduct') questionText = 'Sản phẩm doanh thu cao nhất';
    if (intent === 'todayRevenue') questionText = 'Doanh thu hôm nay';

    if (!questionText) return;

    addMessage(questionText, 'user');

    try {
      setLoading(true);
      let answer;
      if (intent === 'topCustomer') answer = await answerTopCustomer();
      else if (intent === 'topProduct') answer = await answerTopProduct();
      else if (intent === 'todayRevenue') answer = await answerTodayRevenue();
      setLoading(false);
      addMessage(answer, 'bot');
    } catch (err) {
      console.error(err);
      setLoading(false);
      addMessage('Có lỗi khi tải dữ liệu. Bạn thử lại sau nhé.', 'bot');
    }
  });
});
