// Тренажёр «Светофор данных». Основа — раздел о безопасности лекции «Госслужащий в эпоху ИИ».
// Все люди, организации и номера вымышленные. Каждая строка — { kk, ru }.
(function () {
    const L = (kk, ru) => ({ kk, ru });

    const ZONES = {
        green: { name: L('Жасыл', 'Зелёная'), rule: L('Бірден беруге болады', 'Можно сразу') },
        yellow: { name: L('Сары', 'Жёлтая'), rule: L('Иесіздендіргеннен кейін ғана', 'Только после обезличивания') },
        red: { name: L('Қызыл', 'Красная'), rule: L('Жария ЖИ-ге болмайды', 'В публичный ИИ нельзя') }
    };

    // Раунд 1: четыре карточки на каждую зону
    const CARDS = [
        { zone: 'green', text: L('«Әділет» жүйесіндегі заң мәтіні: негізгі тармақтарын қысқаша баяндау', 'Текст закона из «Әділет»: кратко пересказать основные пункты'),
          why: L('Бұл — ашық, ресми жарияланған құжат.', 'Это открытый, официально опубликованный документ.') },
        { zone: 'green', text: L('Мемлекеттік органның сайтында жарияланған ашық бұйрық', 'Открытый приказ, опубликованный на сайте госоргана'),
          why: L('Құжат бәріне қолжетімді, жабық мәлімет жоқ.', 'Документ доступен всем и не содержит закрытых сведений.') },
        { zone: 'green', text: L('Жаттығу үшін ойдан шығарылған өтініш', 'Вымышленное обращение, придуманное для тренировки'),
          why: L('Нақты адам жоқ — қорғайтын дерек те жоқ.', 'Настоящего человека нет, значит, и защищать нечего.') },
        { zone: 'green', text: L('Деректері толтырылмаған қызметтік хаттың бос үлгісі', 'Пустой шаблон служебного письма без данных'),
          why: L('Үлгіде дербес немесе қызметтік дерек жоқ.', 'В шаблоне нет ни персональных, ни служебных сведений.') },
        { zone: 'yellow', text: L('Аты-жөні мен мекенжайы бар тұрғынның өтініші: жауап жобасын дайындау керек', 'Обращение жителя с ФИО и адресом: нужен проект ответа'),
          why: L('Алдымен аты-жөні мен мекенжайын ауыстырыңыз: ЖИ-ге мәселенің мәні ғана керек.', 'Сначала замените ФИО и адрес: ИИ нужна только суть проблемы.') },
        { zone: 'yellow', text: L('ЖШС атауы мен нысан мекенжайы көрсетілген кәсіпкердің шағымы', 'Жалоба предпринимателя с названием ТОО и адресом объекта'),
          why: L('Атауды «Б компаниясы», мекенжайды «Х көшесі» деп ауыстырыңыз.', 'Замените название на «Компания Б», а адрес на «Улица Х».') },
        { zone: 'yellow', text: L('Өтініштерді қарау мерзімін талдау: кестеде аты-жөні бағаны бар', 'Анализ сроков рассмотрения: в таблице есть столбец с ФИО'),
          why: L('Талдауға аты-жөні керек емес. Бағанды жойып, содан кейін жүктеңіз.', 'Для анализа фамилии не нужны. Удалите столбец и только потом загружайте.') },
        { zone: 'yellow', text: L('Азаматтың аты мен телефоны бар жауап хатының жобасы: мәтінді жеңілдету керек', 'Черновик ответа с именем и телефоном гражданина: нужно упростить текст'),
          why: L('Аты мен телефонын алып тастаңыз, дайын мәтінге жұмыс компьютерінде қайта қосыңыз.', 'Уберите имя и телефон, а в готовый текст верните их на рабочем компьютере.') },
        { zone: 'red', text: L('Жәрдемақы алушылар тізімі: аты-жөні, ЖСН, мекенжайы — «қатесін тексер»', 'Список получателей пособия: ФИО, ИИН, адреса — «проверь на ошибки»'),
          why: L('Мұнда тапсырманың өзі дербес деректермен жұмыс істеуді талап етеді. Бұл — деректердің жайылуы.', 'Здесь сама задача — работа с персональными данными. Это утечка.') },
        { zone: 'red', text: L('Қызметтік жүйенің логині мен құпия сөзі', 'Логин и пароль от служебной системы'),
          why: L('Құпия сөзді ешқандай сервиске енгізбейді.', 'Пароли не вводят ни в какие сторонние сервисы.') },
        { zone: 'red', text: L('«Қызмет бабында пайдалану үшін» белгісі бар құжат', 'Документ с пометкой «Для служебного пользования»'),
          why: L('Қолжетімділігі шектеулі ақпаратты жария сервиске жүктеуге тыйым салынған.', 'Информацию ограниченного доступа загружать в публичные сервисы запрещено.') },
        { zone: 'red', text: L('Жұмыс чатындағы әріптестердің қызметтік хат алмасуы', 'Служебная переписка коллег из рабочего чата'),
          why: L('Қызметтік хат алмасу қызыл аймаққа жатады.', 'Служебная переписка относится к красной зоне.') }
    ];

    // Раунд 2: pii — что нужно скрыть (с заменой), остальное — суть обращения
    const PARTS = {
        name: { pii: true, to: L('А азаматы', 'Гражданин А') },
        iin: { pii: true, to: L('[ЖСН]', '[ИИН]') },
        addr: { pii: true, to: L('Х көшесі, N үй', 'Улица Х, дом N') },
        phone: { pii: true, to: L('[телефон]', '[телефон]') },
        company: { pii: true, to: L('Б компаниясы', 'Компания Б') },
        flat: { pii: true, to: L('N пәтерде', 'квартиры N') },
        neighbour: { pii: true, to: L('В азаматы', 'Гражданин В') },
        since: {}, house: {}, water: {}, restore: {}, recount: {}
    };

    // Строка — обычный текст, пара [id, текст] — фрагмент, на который можно нажать
    const LETTER = {
        ru: ['Здравствуйте! Я, ', ['name', 'Серикова Алия Болатовна'], ', ИИН ', ['iin', '000000000000'],
             ', проживаю по адресу: ', ['addr', 'ул. Примерная, 12, кв. 5'], ', телефон ', ['phone', '+7 700 000-00-00'], '. ',
             ['since', 'С 3 ноября'], ' ', ['house', 'в нашем доме'], ' ', ['water', 'нет горячей воды'], '. Подрядчик ',
             ['company', 'ТОО «Ромашка-Сервис»'], ' не отвечает, это подтверждает мой сосед ', ['neighbour', 'Ерлан Тестов'], ' из ',
             ['flat', 'квартиры 6'], '. Прошу ', ['restore', 'восстановить подачу воды'], ' и ', ['recount', 'сделать перерасчёт'], '.'],
        kk: ['Сәлеметсіз бе! Мен, ', ['name', 'Серікова Әлия Болатқызы'], ', ЖСН ', ['iin', '000000000000'],
             ', мекенжайым: ', ['addr', 'Үлгі көшесі, 12-үй, 5-пәтер'], ', телефоным ', ['phone', '+7 700 000-00-00'], '. ',
             ['since', '3 қарашадан бері'], ' ', ['house', 'біздің үйде'], ' ', ['water', 'ыстық су жоқ'], '. Мердігер ',
             ['company', '«Ромашка-Сервис» ЖШС'], ' жауап бермейді, мұны ', ['flat', '6-пәтерде'], ' тұратын көршім ',
             ['neighbour', 'Ерлан Тестов'], ' растайды. ', ['restore', 'Су беруді қалпына келтіріп'], ', ',
             ['recount', 'қайта есептеу жүргізуіңізді'], ' сұраймын.']
    };

    const UI = {
        yours: L('Сіздің жауабыңыз', 'Ваш ответ'),
        correct: L('Дұрыс жауап', 'Правильный ответ'),
        right: L('Дұрыс', 'Верно'),
        wrong: L('Қате', 'Неверно'),
        leak: L('Назар аударыңыз: бұл деректер жайылып кетер еді', 'Осторожно: так эти данные утекли бы'),
        next: L('Келесі карточка →', 'Следующая карточка →'),
        toRound2: L('2-раундқа өту →', 'Перейти ко 2 раунду →'),
        picked: L('Белгіленді: {n}', 'Отмечено: {n}'),
        empty: L('Алдымен кемінде бір фрагментті белгілеңіз.', 'Сначала отметьте хотя бы один фрагмент.')
    };

    const $ = id => document.getElementById(id);
    const T = s => `<span class="lang-kk">${s.kk}</span><span class="lang-ru">${s.ru}</span>`;
    const fill = (s, n) => L(s.kk.replace('{n}', n), s.ru.replace('{n}', n));

    let deck = [], index = 0, answers = [], selected = new Set();

    function shuffle(list) {
        const a = list.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function show(id) {
        ['intro', 'round1', 'round2', 'result'].forEach(s => { $(s).hidden = s !== id; });
        window.scrollTo(0, 0);
    }

    // ---------- Раунд 1 ----------
    function showCard() {
        const card = deck[index];
        $('cardNo').textContent = (index + 1) + ' / ' + deck.length;
        $('cardBar').style.width = (index / deck.length * 100) + '%';
        $('card').innerHTML = T(card.text);
        $('cardFeedback').hidden = true;
        $('cardNext').hidden = true;
        $('zones').querySelectorAll('button').forEach(b => {
            const zone = ZONES[b.dataset.zone];
            b.disabled = false;
            b.className = 'zone ' + b.dataset.zone;
            b.innerHTML = `<i aria-hidden="true"></i><b>${T(zone.name)}</b><span>${T(zone.rule)}</span>`;
        });
    }

    function mark(button, icon, label) {
        button.insertAdjacentHTML('afterbegin',
            `<span class="choice-mark"><span aria-hidden="true">${icon}</span> ${T(label)}</span>`);
    }

    function answer(zone, button) {
        const card = deck[index];
        const ok = zone === card.zone;
        answers.push({ card, zone });
        $('cardBar').style.width = ((index + 1) / deck.length * 100) + '%';
        $('zones').querySelectorAll('button').forEach(b => { b.disabled = true; });
        button.classList.add('picked', ok ? 'good' : 'bad');
        mark(button, ok ? '✓' : '✕', UI.yours);
        if (!ok) {
            const right = $('zones').querySelector(`[data-zone="${card.zone}"]`);
            right.classList.add('correct');
            mark(right, '✓', UI.correct);
        }
        // Выпустили данные из более строгой зоны в более свободную
        const rank = { green: 0, yellow: 1, red: 2 };
        const leaked = rank[zone] < rank[card.zone];
        const fb = $('cardFeedback');
        fb.className = 'feedback ' + (ok ? 'good' : leaked ? 'bad' : 'mid');
        fb.innerHTML = `<b>${T(ok ? UI.right : leaked ? UI.leak : UI.wrong)}</b>${T(card.why)}`;
        fb.hidden = false;
        const next = $('cardNext');
        next.innerHTML = T(index === deck.length - 1 ? UI.toRound2 : UI.next);
        next.hidden = false;
        next.focus({ preventScroll: true });
        if (window.innerWidth <= 820) next.scrollIntoView({ block: 'nearest' });
    }

    function nextCard() {
        if (index === deck.length - 1) return startLetter();
        index++;
        showCard();
        if (window.innerWidth <= 820) $('round1').scrollIntoView({ block: 'start' });
    }

    // ---------- Раунд 2 ----------
    const chunks = id => $('letter').querySelectorAll(`[data-id="${id}"]`);

    function startLetter() {
        selected = new Set();
        $('letter').innerHTML = ['kk', 'ru'].map(lang => `<p class="lang-${lang}">` + LETTER[lang].map(part =>
            typeof part === 'string' ? part :
                `<span class="chunk" role="button" tabindex="0" aria-pressed="false" data-id="${part[0]}">${part[1]}</span>`
        ).join('') + '</p>').join('');
        $('letterFeedback').hidden = true;
        $('checkBtn').hidden = false;
        $('finishBtn').hidden = true;
        updateCount();
        show('round2');
    }

    function updateCount() { $('pickedCount').innerHTML = T(fill(UI.picked, selected.size)); }

    function toggle(el) {
        if ($('checkBtn').hidden || !el.classList.contains('chunk')) return;
        const id = el.dataset.id;
        const on = !selected.has(id);
        if (on) selected.add(id); else selected.delete(id);
        chunks(id).forEach(c => { c.classList.toggle('on', on); c.setAttribute('aria-pressed', String(on)); });
        $('letterFeedback').hidden = true;
        updateCount();
    }

    function letterScore() {
        const need = Object.keys(PARTS).filter(id => PARTS[id].pii);
        const found = need.filter(id => selected.has(id));
        const missed = need.filter(id => !selected.has(id));
        const extra = [...selected].filter(id => !PARTS[id].pii);
        return { need, found, missed, extra };
    }

    function checkLetter() {
        const fb = $('letterFeedback');
        if (!selected.size) {
            fb.className = 'feedback mid';
            fb.innerHTML = T(UI.empty);
            fb.hidden = false;
            return;
        }
        const r = letterScore();
        r.found.forEach(id => chunks(id).forEach(c => c.classList.add('found')));
        r.missed.forEach(id => chunks(id).forEach(c => c.classList.add('missed')));
        r.extra.forEach(id => chunks(id).forEach(c => c.classList.add('extra')));
        $('letter').querySelectorAll('.chunk').forEach(c => { c.removeAttribute('tabindex'); c.setAttribute('aria-disabled', 'true'); });

        const clean = ['kk', 'ru'].map(lang => `<p class="lang-${lang}">` + LETTER[lang].map(part => {
            if (typeof part === 'string') return part;
            const info = PARTS[part[0]];
            return info.pii ? `<mark>${info.to[lang]}</mark>` : part[1];
        }).join('') + '</p>').join('');

        const summary = L(
            `Табылды: ${r.found.length} / ${r.need.length}. Өткізіп алынды: ${r.missed.length}. Артық белгіленді: ${r.extra.length}.`,
            `Найдено: ${r.found.length} из ${r.need.length}. Пропущено: ${r.missed.length}. Лишних отметок: ${r.extra.length}.`);
        const perfect = !r.missed.length && !r.extra.length;
        fb.className = 'feedback ' + (perfect ? 'good' : r.missed.length ? 'bad' : 'mid');
        fb.innerHTML = `<b>${T(summary)}</b>
            <div class="legend">
                <span class="found">✓ ${T(L('дұрыс жасырылды', 'скрыто верно'))}</span>
                <span class="missed">✕ ${T(L('жасыру керек еді', 'нужно было скрыть'))}</span>
                <span class="extra">! ${T(L('қалдыруға болады', 'можно оставить'))}</span>
            </div>
            <div class="clean"><strong>${T(L('Иесіздендірілген мәтін', 'Обезличенный текст'))}</strong>${clean}</div>`;
        fb.hidden = false;
        $('checkBtn').hidden = true;
        $('finishBtn').hidden = false;
        $('finishBtn').focus({ preventScroll: true });
    }

    // ---------- Итог ----------
    function showResult() {
        const cardsOk = answers.filter(a => a.zone === a.card.zone).length;
        const r = letterScore();
        const letterOk = Math.max(0, r.found.length - r.extra.length);
        const score = Math.round((cardsOk + letterOk) / (CARDS.length + r.need.length) * 100);
        const redLeaks = answers.filter(a => a.card.zone === 'red' && a.zone !== 'red').length;

        let verdict;
        if (redLeaks || r.missed.length > 2) verdict = L('Деректер жайылып кетер еді', 'Данные утекли бы');
        else if (score >= 90) verdict = L('Деректер сенімді қолда', 'Данные в надёжных руках');
        else verdict = L('Жақсы, бірақ тағы жаттығу керек', 'Неплохо, но стоит потренироваться');

        try {
            const best = parseInt(localStorage.getItem('data_game_best'), 10);
            if (isNaN(best) || score > best) localStorage.setItem('data_game_best', String(score));
        } catch (e) { /* без сохранения результата */ }

        const mistakes = answers.filter(a => a.zone !== a.card.zone).map(a =>
            `<li class="bad"><b>${T(a.card.text)}</b>
             <small>${T(UI.yours)}: ${T(ZONES[a.zone].name)}</small>${T(a.card.why)}
             <p class="right">✓ <b>${T(UI.correct)}:</b> ${T(ZONES[a.card.zone].name)} — ${T(ZONES[a.card.zone].rule)}</p></li>`).join('');

        $('result').innerHTML = `
            <div class="score">${score}%</div>
            <h2 class="verdict" tabindex="-1">${T(verdict)}</h2>
            <p>${T(L(`Карточкалар: ${cardsOk} / ${CARDS.length}. Өтініште табылған деректер: ${r.found.length} / ${r.need.length}.`,
                     `Карточки: ${cardsOk} из ${CARDS.length}. Найдено данных в обращении: ${r.found.length} из ${r.need.length}.`))}</p>
            ${mistakes ? `<ul class="review">${mistakes}</ul>` : ''}
            <h3 class="rule-head">${T(L('Есте сақтаңыз', 'Запомните'))}</h3>
            <p>${T(L('Жібермес бұрын тексеріңіз: мәтінде аты-жөні, ЖСН, мекенжай, телефон, компания атауы жоқ па?',
                     'Перед отправкой проверьте: нет ли в тексте ФИО, ИИН, адреса, телефона, названия компании?'))}</p>
            <div class="actions">
                <button type="button" class="btn btn-primary" id="againBtn">${T(L('Қайта өту', 'Пройти ещё раз'))}</button>
                <a class="btn btn-line" href="../lectures/ai-new-role-gov-lecture.html?v=d69788d0">${T(L('Дәрісті оқу →', 'Читать лекцию →'))}</a>
                <a class="btn btn-line" href="../index.html?v=d69788d0#trainers">${T(L('Басқа тренажерлер', 'Другие тренажёры'))}</a>
            </div>`;
        $('againBtn').addEventListener('click', start);
        show('result');
        $('result').querySelector('.verdict').focus({ preventScroll: true });
    }

    function start() {
        deck = shuffle(CARDS);
        index = 0;
        answers = [];
        show('round1');
        showCard();
    }

    document.addEventListener('DOMContentLoaded', () => {
        $('startBtn').addEventListener('click', start);
        $('zones').querySelectorAll('button').forEach(b => b.addEventListener('click', () => answer(b.dataset.zone, b)));
        $('cardNext').addEventListener('click', nextCard);
        $('letter').addEventListener('click', e => toggle(e.target));
        $('letter').addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(e.target); }
        });
        $('checkBtn').addEventListener('click', checkLetter);
        $('finishBtn').addEventListener('click', showResult);
    });
})();
