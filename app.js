const CANDIDATES = [
  { name: "Артем Васильев", hasId: true, role: "Аналитик-разработчик", score: 92, level: "Высокий", section: "A", status: "Новый кандидат" },
  { name: "Марина Волкова", hasId: true, role: "ML-аналитик", score: 88, level: "Высокий", section: "B", status: "Техническое интервью" },
  { name: "Дмитрий Соколов", hasId: true, role: "Разработчик бэкенда", score: 75, level: "Средний", section: "C", status: "Новый кандидат" },
  { name: "Иван Петров", hasId: true, role: "Аналитик-разработчик", score: 85, level: "Высокий", section: "B", status: "Финалист" },
  { name: "Аня Сидорова", hasId: true, role: "Разработчик-фронтенда", score: 85, level: "Высокий", section: "D", status: "Техническое интервью" },
  { name: "Катя Соколова", hasId: false, role: "Разработчик-фронтенда", score: 85, level: "Высокий", section: "B", status: "Новый кандидат" },
  { name: "Олег Кузнецов", hasId: true, role: "DevOps", score: 78, level: "Средний", section: "C", status: "Алгоритмическая секция" },
  { name: "Полина Орлова", hasId: true, role: "ML-аналитик", score: 91, level: "Высокий", section: "A", status: "Выставили оффер" },
  { name: "Никита Морозов", hasId: true, role: "Мобильный разработчик", score: 64, level: "Средний", section: "D", status: "Техническое интервью" },
  { name: "Елена Лебедева", hasId: true, role: "Разработчик бэкенда", score: 82, level: "Высокий", section: "B", status: "Финалист" },
  { name: "Михаил Зайцев", hasId: false, role: "Разработчик-фронтенда", score: 41, level: "Низкий", section: "E", status: "Новый кандидат" },
  { name: "София Новикова", hasId: true, role: "Аналитик-разработчик", score: 73, level: "Средний", section: "C", status: "Техническое интервью" },
  { name: "Артур Беляев", hasId: true, role: "DevOps", score: 89, level: "Высокий", section: "A", status: "Финалист" },
  { name: "Дарья Егорова", hasId: true, role: "ML-аналитик", score: 56, level: "Средний", section: "D", status: "Алгоритмическая секция" },
  { name: "Кирилл Фомин", hasId: true, role: "Мобильный разработчик", score: 80, level: "Высокий", section: "B", status: "Выставили оффер" },
  { name: "Вера Павлова", hasId: false, role: "Разработчик бэкенда", score: 35, level: "Низкий", section: "E", status: "Новый кандидат" },
  { name: "Глеб Тарасов", hasId: true, role: "Аналитик-разработчик", score: 90, level: "Высокий", section: "A", status: "Финалист" },
  { name: "Ольга Киселева", hasId: true, role: "Разработчик-фронтенда", score: 70, level: "Средний", section: "C", status: "Техническое интервью" },
];

const ROLES = ["Аналитик-разработчик","Разработчик бэкенда","Разработчик-фронтенда","ML-аналитик","DevOps","Мобильный разработчик"];
const SECTIONS = ["A","B","C","D","E"];
const STATUSES = ["Новый кандидат","Техническое интервью","Алгоритмическая секция","Финалист","Выставили оффер"];

const $ = (id) => document.getElementById(id);

function fillSelect(sel, items, prefix="") {
  items.forEach(v => {
    const o = document.createElement("option");
    o.value = v; o.textContent = prefix + v;
    sel.appendChild(o);
  });
}
fillSelect($("f-role"), ROLES);
fillSelect($("f-section"), SECTIONS, "Секция ");
fillSelect($("f-status"), STATUSES);

const state = { search:"", scoreMin:0, role:"", section:"", status:"" };

function levelClass(l){ return l==="Высокий"?"high":l==="Средний"?"mid":"low"; }

function render(){
  const tbody = $("tbody");
  const rows = CANDIDATES.filter(c =>
    c.name.toLowerCase().includes(state.search.toLowerCase()) &&
    c.score >= state.scoreMin &&
    (!state.role || c.role===state.role) &&
    (!state.section || c.section===state.section) &&
    (!state.status || c.status===state.status)
  );
  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty">Ничего не найдено</td></tr>`;
    return;
  }
  tbody.innerHTML = rows.map(c => `
    <tr>
      <td><div class="cand">
        <div class="avatar">👤</div>
        <div><div class="cand-name">${c.name}</div>${c.hasId?'<div class="cand-id">ID</div>':''}</div>
      </div></td>
      <td>${c.role}</td>
      <td><span class="badge ${levelClass(c.level)}">${c.score}% (${c.level})</span></td>
      <td>${c.section}</td>
      <td>${c.status}</td>
    </tr>`).join("");
}

$("search").addEventListener("input", e => { state.search = e.target.value; render(); });
$("f-score").addEventListener("change", e => { state.scoreMin = +e.target.value; render(); });
$("f-role").addEventListener("change", e => { state.role = e.target.value; render(); });
$("f-section").addEventListener("change", e => { state.section = e.target.value; render(); });
$("f-status").addEventListener("change", e => { state.status = e.target.value; render(); });
$("reset").addEventListener("click", () => {
  state.search=""; state.scoreMin=0; state.role=""; state.section=""; state.status="";
  $("search").value="";
  $("f-score").value="0"; $("f-role").value=""; $("f-section").value=""; $("f-status").value="";
  render();
});

render();
