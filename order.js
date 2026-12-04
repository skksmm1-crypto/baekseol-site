// Order inquiry page: the fields, notice and wording of the client's form (baekseol.kr bbs/write.php?bo_table=order).
// Every text is [Korean, Russian, English], the same order as T in site.js.
const O = {
  h: ["발주 문의", "Запрос на заказ", "Order Inquiry"],
  p: ["아래 내용을 남겨 주시면 담당자가 확인 후 연락드립니다.", "Оставьте данные ниже — наш менеджер свяжется с вами.", "Leave the details below and our team will get back to you."],
  ag_h: ["개인정보 수집 및 이용 동의", "Согласие на сбор и использование персональных данных", "Consent to collect and use personal information"],
  ag_p: ["백설은 발주 문의에 대한 상담 및 응대를 위하여 아래와 같이 개인정보를 수집 및 이용합니다.", "Baekseol собирает и использует персональные данные для консультаций и ответов на запросы о заказе:", "Baekseol collects and uses personal information as follows, to consult on and answer order inquiries."],
  ag_ok: ["위 내용을 모두 확인하였으며, 개인정보 수집 및 이용에 동의합니다.", "Я ознакомился(-ась) с условиями и согласен(-на) на сбор и использование персональных данных.", "I have read the above and agree to the collection and use of my personal information."],
  send: ["문의등록", "Отправить запрос", "Submit inquiry"],
  need: ["* 표시 항목을 모두 입력해 주세요.", "Заполните все поля, отмеченные *.", "Please fill in every field marked *."],
  mail: ["이메일 주소를 확인해 주세요.", "Проверьте адрес электронной почты.", "Please check the email address."],
  agree: ["개인정보 수집 및 이용에 동의해 주세요.", "Подтвердите согласие на обработку данных.", "Please agree to the collection and use of personal information."],
  done_h: ["메일 앱에서 보내기를 눌러 주세요.", "Нажмите «Отправить» в почтовом приложении.", "Press Send in your mail app."],
  done_p: ["입력하신 내용을 메일에 담았습니다. 첨부할 파일은 메일에 직접 추가해 주세요. 메일 앱이 열리지 않으면 info@opuslife.net 으로 보내 주세요.", "Мы перенесли ваши данные в письмо. Файлы прикрепите прямо к письму. Если почтовое приложение не открылось, напишите на info@opuslife.net.", "Your details are now in an email. Attach any files to that email. If your mail app did not open, write to info@opuslife.net."],
  subj: ["발주 문의", "Запрос на заказ", "Order inquiry"],
  back: ["글로벌 파트너십으로", "К глобальному партнёрству", "Back to Global Partnership"],
};
// [name, input type (area: the message, file: the attachment), label, placeholder, required]
const FIELDS = [
  ["company", "text", ["회사명", "Компания", "Company"], ["(주)스킨케어코리아", "ООО «Скинкеа»", "Skincare Co., Ltd."], true],
  ["person", "text", ["담당자", "Контактное лицо", "Contact person"], ["김지은", "Имя и фамилия", "Full name"], true],
  ["phone", "tel", ["연락처", "Телефон", "Phone"], ["010-1234-5678", "+998 90 123 45 67", "+998 90 123 45 67"], true],
  ["email", "email", ["이메일", "Эл. почта", "Email"], "example@company.com", true],
  ["product", "text", ["제품명 또는 관심 제품군", "Продукт или интересующая линия", "Product or product line of interest"], ["백설 올인원크림, 미스트 등", "Baekseol All In One Cream, мист и т. д.", "Baekseol All In One Cream, mist, etc."], true],
  ["volume", "text", ["예상 발주 규모", "Ожидаемый объём заказа", "Expected order size"], ["500개 or 협의 후 결정", "500 шт. или по договорённости", "500 units, or to be discussed"], true],
  ["message", "area", ["문의 내용", "Сообщение", "Message"], ["구체적인 요청사항, 유통 채널, 제안 내용 등 자유롭게 기재해주세요.", "Опишите ваш запрос, каналы продаж, предложения — в свободной форме.", "Tell us your requests, sales channels and proposals, in your own words."], false],
];
const TERMS = [
  ["수집 항목: 회사명, 담당자 이름, 연락처, 이메일 주소, 문의 내용 등", "Какие данные: компания, имя контактного лица, телефон, эл. почта, текст запроса и др.", "What is collected: company, contact name, phone, email address, the inquiry itself, etc."],
  ["수집 목적: 발주 관련 문의 접수 및 상담, 거래 협의", "Цель: приём запросов и консультации по заказам, согласование сделки", "Purpose: receiving and consulting on order inquiries, negotiating the deal"],
  ["보유 및 이용 기간: 문의 접수일로부터 1년간 보관 후 파기", "Срок хранения: 1 год с даты запроса, затем удаление", "Retention: kept for one year from the inquiry date, then destroyed"],
  ["개인정보 수집에 동의하지 않으실 경우, 문의 접수가 제한될 수 있습니다.", "Без согласия на сбор данных приём запроса может быть ограничен.", "If you do not agree, we may be unable to accept the inquiry."],
];

const $ = id => document.getElementById(id);
const pick = v => typeof v === "string" ? v : v[lang];
$("oFields").innerHTML = FIELDS.map(([name, type, , , need]) => {
  const attrs = `id="o_${name}" name="${name}"${need ? " required" : ""}`;
  const field = type === "area" ? `<textarea ${attrs}></textarea>` : `<input type="${type}" ${attrs}${type === "email" ? ' autocomplete="email"' : type === "tel" ? ' autocomplete="tel"' : ""}>`;
  return `<div class="ord-row${type === "area" ? " top" : ""}"><label for="o_${name}"><span></span>${need ? "<i aria-hidden=\"true\">*</i>" : ""}</label>${field}</div>`;
}).join("");
$("oTerms").innerHTML = TERMS.map(() => "<li></li>").join("");

onRender(() => {
  document.querySelectorAll("[data-o]").forEach(el => { el.textContent = O[el.dataset.o][lang]; });
  document.title = O.h[lang] + " · Baekseol";
  FIELDS.forEach(([name, type, label, hint]) => {
    document.querySelector(`label[for="o_${name}"] span`).textContent = label[lang];
    if (type !== "file") $("o_" + name).placeholder = pick(hint);
  });
  [...$("oTerms").children].forEach((li, i) => { li.textContent = TERMS[i][lang]; });
  $("oErr").textContent = "";
});

// checks the form, then opens the visitor's mail app with the answers addressed to the company.
// shortcut: it relies on the visitor having a mail app and pressing Send, and cannot carry a file; move to a form service or a server when inquiries matter
$("oForm").addEventListener("submit", e => {
  e.preventDefault();
  const fields = FIELDS.filter(f => f[4]).map(f => $("o_" + f[0]));
  fields.forEach(el => el.classList.toggle("bad", !el.value.trim()));
  const empty = fields.find(el => !el.value.trim()), mail = $("o_email");
  const badMail = !empty && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.value.trim());
  mail.classList.toggle("bad", mail.classList.contains("bad") || badMail);
  const why = empty ? "need" : badMail ? "mail" : !$("oAgree").checked ? "agree" : "";
  $("oErr").textContent = why ? O[why][lang] : "";
  if (why) { (empty || (badMail ? mail : $("oAgree"))).focus(); return; }
  const body = FIELDS.map(f => `${f[2][lang]}: ${$("o_" + f[0]).value.trim()}`).join("\n");
  location.href = `mailto:info@opuslife.net?subject=${encodeURIComponent(`${O.subj[lang]} · ${$("o_company").value.trim()}`)}&body=${encodeURIComponent(body)}`;
  $("oForm").hidden = true; $("oDone").hidden = false; $("oDone").focus();
  scrollTo({ top: 0 });
});
