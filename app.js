let score = parseInt(localStorage.getItem('aistudy_score') || '0');
let reviewed = parseInt(localStorage.getItem('aistudy_reviewed') || '0');
const updateStats = () => {
  document.getElementById('score').textContent = score;
  document.getElementById('level').textContent = Math.floor(score / 50) + 1;
  document.getElementById('reviewed').textContent = reviewed;
  localStorage.setItem('aistudy_score', score);
  localStorage.setItem('aistudy_reviewed', reviewed);
};
updateStats();

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn, .tab').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

const kb = {
  'bfs': 'BFS (Breadth-First Search) duyệt đồ thị theo chiều rộng bằng hàng đợi FIFO, đảm bảo tìm đường đi ngắn nhất trên đồ thị không trọng số.',
  'a*': 'Thuật toán A* sử dụng hàm đánh giá f(n) = g(n) + h(n) để tìm đường đi tối ưu nhanh hơn BFS.',
  'sm-2': 'SM-2 (SuperMemo-2) là thuật toán lặp lại ngắt quãng giúp tính khoảng thời gian ôn tập tối ưu dựa trên hệ số dễ (EF).',
  'ai': 'Trí tuệ nhân tạo (AI) trong giáo dục giúp cá nhân hóa lộ trình học, tự động tóm tắt tài liệu và sinh câu hỏi kiểm tra.'
};

document.getElementById('chat-send').addEventListener('click', () => {
  const input = document.getElementById('chat-input');
  const q = input.value.trim();
  if (!q) return;
  const box = document.getElementById('chat-box');
  box.innerHTML += `<div class="msg user">${q}</div>`;
  const ql = q.toLowerCase();
  let ans = 'Mình đã ghi nhận câu hỏi của bạn! Hãy thử hỏi về BFS, A*, SM-2 hoặc AI trong giáo dục.';
  for (const k in kb) { if (ql.includes(k)) { ans = kb[k]; break; } }
  box.innerHTML += `<div class="msg bot"><strong>AI Study:</strong> ${ans}</div>`;
  box.scrollTop = box.scrollHeight;
  input.value = '';
  score += 5;
  updateStats();
});

document.getElementById('summary-btn').addEventListener('click', () => {
  const text = document.getElementById('summary-input').value.trim();
  if (!text) return;
  const sents = text.split(/[.!?]+/).map(s => s.trim()).filter(Boolean);
  const top = sents.slice(0, Math.max(1, Math.ceil(sents.length * 0.4))).join('. ') + '.';
  document.getElementById('summary-output').textContent = top;
  score += 10;
  updateStats();
});

const quizBank = [
  { q: 'Công thức hàm đánh giá của thuật toán A* là gì?', opts: ['f(n) = g(n) + h(n)', 'f(n) = g(n) - h(n)', 'f(n) = g(n) * h(n)'], a: 0 },
  { q: 'Thuật toán BFS sử dụng cấu trúc dữ liệu nào?', opts: ['Stack (LIFO)', 'Queue (FIFO)', 'Tree'], a: 1 }
];
let qi = 0;
document.getElementById('quiz-btn').addEventListener('click', () => {
  const item = quizBank[qi % quizBank.length];
  qi++;
  let html = `<p><strong>${item.q}</strong></p>`;
  item.opts.forEach((o, i) => {
    html += `<button style="margin:4px" onclick="checkQuiz(${i}, ${item.a})">${o}</button>`;
  });
  document.getElementById('quiz-container').innerHTML = html;
});
window.checkQuiz = (sel, ans) => {
  if (sel === ans) { alert('Chính xác! +15 điểm'); score += 15; updateStats(); }
  else { alert('Chưa đúng, hãy thử lại nhé!'); }
};

const cards = [
  { q: 'SM-2 dùng để làm gì?', a: 'Tính lịch ôn tập lặp lại ngắt quãng tối ưu cho người học.' },
  { q: 'Extractive Summarization là gì?', a: 'Tóm tắt văn bản bằng cách trích xuất các câu có trọng số quan trọng nhất.' }
];
let ci = 0;
const showCard = () => {
  document.getElementById('card-box').innerHTML = `<strong>Mặt trước:</strong> ${cards[ci].q}<br><br><em>Mặt sau:</em> ${cards[ci].a}`;
};
showCard();
window.rateCard = (q) => {
  reviewed++; score += q * 2; ci = (ci + 1) % cards.length;
  showCard(); updateStats();
};
