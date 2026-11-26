// «Убери лишний шаг»: головоломка по аудиту процедуры.
// Основа — раздел о дебюрократизации лекции «Госслужащий в эпоху ИИ».
// Процедуры и сроки условные. Каждая строка — { kk, ru }.
(function () {
    const L = (kk, ru) => ({ kk, ru });
    const DIGITAL_DAYS = 0.1; // сколько занимает шаг, переведённый в цифру

    const ACTIONS = {
        keep: { icon: '✋', name: L('Қалдыру', 'Оставить') },
        digital: { icon: '⚡', name: L('Цифрға көшіру', 'В цифру') },
        remove: { icon: '✂', name: L('Алып тастау', 'Убрать') }
    };

    // История, на которую ссылается объяснение: открывается в новой вкладке, чтобы не потерять ход игры
    const NURBOL = {
        href: '../lectures/ai-new-role-gov-lecture.html?v=d69788d0#nurbol-story',
        text: L('Нұрбол оқиғасын оқу', 'Прочитать историю Нурбола')
    };

    // step(дни, правильное действие, шаг, объяснение, ссылка на подробности)
    const S = (days, answer, text, why, more) => ({ days, answer, text, why, more });

    const LEVELS = [
        {
            title: L('Төлем тағайындау', 'Назначение выплаты'),
            steps: [
                S(2, 'digital', L('Өтініш беруші басқа органнан анықтама әкеледі', 'Заявитель приносит справку из другого ведомства'),
                  L('Мәлімет қажет, бірақ оны азамат тасымауы тиіс: Smart Bridge арқылы жүйе өзі алады.', 'Сведения нужны, но носить их гражданин не должен: система получает их сама через Smart Bridge.')),
                S(1, 'digital', L('Маман өтінішті басып шығарып, қол қойдыруға апарады', 'Специалист распечатывает заявление и несёт на подпись'),
                  L('Қол қажет, қағаз қажет емес: ЭЦҚ мен ЭҚАЖ.', 'Подпись нужна, бумага — нет: ЭЦП и СЭД.')),
                S(0.5, 'remove', L('Электрондық жүйедегі өтініш қағаз журналға қайта жазылады', 'Заявление из электронной системы переписывают в бумажный журнал'),
                  L('Таза қайталау: жазба жүйеде бар.', 'Чистый дубль: запись уже есть в системе.')),
                S(1, 'keep', L('Базалардағы деректер қайшы келеді, маман жағдайды анықтайды', 'Данные в базах расходятся, специалист разбирается в ситуации'),
                  L('Даулы жағдайда адам керек: Нұрбол оқиғасы дәл осы туралы.', 'В спорном случае нужен человек: именно об этом история Нурбола.'), NURBOL),
                S(2, 'remove', L('Шешімді өзгертпейтін сабақтас бөлімнің бұрыштамасы', 'Виза смежного отдела, которая не меняет решение'),
                  L('Нәтижеге әсер етпейтін қадам — анықтама бойынша артық.', 'Шаг, не влияющий на результат, по определению лишний.')),
                S(5, 'remove', L('Қарапайым жағдай комиссия қарауына жіберіледі', 'Простой случай отправляют на комиссию'),
                  L('Жауапкершіліктен қорқу. Басшы өзі шешуі тиіс.', 'Страх ответственности. Руководитель должен решать сам.')),
                S(0.5, 'keep', L('Бас тарту себебін азаматқа түсіндіру', 'Объяснить гражданину причину отказа'),
                  L('«Жүйе солай деді» — түсіндірме емес. Бұл қадам адамдікі.', '«Так решила система» — не объяснение. Этот шаг остаётся за человеком.'))
            ]
        },
        {
            title: L('Өтінішке жауап', 'Ответ на обращение'),
            steps: [
                S(0.5, 'remove', L('e-Otinish деректері Excel кестесіне қолмен көшіріледі', 'Данные из e-Otinish вручную переносят в таблицу Excel'),
                  L('Екінші есеп жүйені қайталайды және қате қосады.', 'Второй учёт дублирует систему и добавляет ошибки.')),
                S(1, 'digital', L('Өтініштің қағаз көшірмесі бөлімге курьермен жеткізіледі', 'Бумажную копию обращения несут в отдел курьером'),
                  L('Тапсыру керек, бірақ ЭҚАЖ мұны бірден жасайды.', 'Передать нужно, но СЭД делает это мгновенно.')),
                S(2, 'remove', L('Өтініште көрсетілген мекенжайды өтініш берушіден қайта сұрау', 'У заявителя заново запрашивают адрес, уже указанный в обращении'),
                  L('Бар мәліметті екінші рет талап етуге болмайды.', 'Требовать сведения, которые уже есть, нельзя.')),
                S(2, 'keep', L('Факт даулы болғандықтан, орнына барып тексеру', 'Факт спорный, поэтому специалист выезжает на место'),
                  L('Көзбен көру керек жерде ешбір жүйе алмастыра алмайды.', 'Там, где нужно увидеть своими глазами, система не заменит.')),
                S(1, 'digital', L('Жауап жобасы әр жолы басынан бастап қолмен жазылады', 'Проект ответа каждый раз пишут с нуля вручную'),
                  L('Иесіздендірілген мәтін бойынша жобаны ЖИ дайындайды, маман тексереді.', 'Черновик по обезличенному тексту готовит ИИ, специалист проверяет.')),
                S(3, 'remove', L('Бөлім құзыретіндегі жауап үш басшыдан кезекпен келісіледі', 'Ответ в компетенции отдела по очереди согласуют три начальника'),
                  L('Шешім қабылдау құқығы бар адам біреу болуы тиіс.', 'Право решать должно быть у одного ответственного.')),
                S(0.5, 'keep', L('Жауапты орындаушы фактілерді тексеріп, қол қояды', 'Ответственный проверяет факты и подписывает ответ'),
                  L('Жауапкершілік машинаға өтпейді.', 'Ответственность не переходит к машине.')),
                S(0.5, 'digital', L('Мерзімдер туралы телефонмен еске салу', 'О сроках напоминают по телефону'),
                  L('Автоматты хабарлама мұны сенімдірек жасайды.', 'Автоматическое уведомление делает это надёжнее.'))
            ]
        }
    ];

    const TOTAL = LEVELS.reduce((n, level) => n + level.steps.length, 0);
    const UI = {
        yours: L('Сіз', 'Вы'),
        correct: L('Дұрысы', 'Верно'),
        right: L('Дұрыс', 'Верно'),
        wrong: L('Қате', 'Неверно'),
        level: L('{n}-процедура / {total}', 'Процедура {n} из {total}'),
        nextLevel: L('Келесі процедура →', 'Следующая процедура →'),
        finish: L('Нәтижені көру →', 'Посмотреть результат →'),
        left: L('Шешілмеген қадам: {n}', 'Шагов без решения: {n}')
    };

    const $ = id => document.getElementById(id);
    const T = s => `<span class="lang-kk">${s.kk}</span><span class="lang-ru">${s.ru}</span>`;
    const fill = (s, values) => {
        const apply = text => Object.entries(values).reduce((t, [k, v]) => t.replace(`{${k}}`, v), text);
        return L(apply(s.kk), apply(s.ru));
    };
    const num = n => String(Math.round(n * 10) / 10).replace('.', ',');
    const days = n => T(L(`${num(n)} күн`, `${num(n)} дн.`));
    const spent = (step, action) => action === 'remove' ? 0 : action === 'digital' ? Math.min(step.days, DIGITAL_DAYS) : step.days;
    const sum = list => list.reduce((a, b) => a + b, 0);

    let level = 0, picks = [], log = [];

    function counter() {
        const steps = LEVELS[level].steps;
        const before = sum(steps.map(s => s.days));
        const now = sum(steps.map((s, i) => picks[i] ? spent(s, picks[i]) : s.days));
        const count = steps.filter((s, i) => picks[i] !== 'remove').length;
        const rest = steps.filter((s, i) => !picks[i]).length;
        $('daysBefore').innerHTML = days(before);
        $('daysNow').innerHTML = days(now);
        $('daysFill').style.width = now / before * 100 + '%';
        $('stepsNow').textContent = count + ' / ' + steps.length;
        $('stepsLeft').innerHTML = rest ? T(fill(UI.left, { n: rest })) : '';
    }

    function showLevel() {
        const data = LEVELS[level];
        picks = [];
        $('levelNo').innerHTML = T(fill(UI.level, { n: level + 1, total: LEVELS.length }));
        $('levelTitle').innerHTML = T(data.title);
        $('list').innerHTML = data.steps.map((s, i) => `
            <li class="step" data-i="${i}">
                <div class="step-top"><b>${i + 1}</b><p>${T(s.text)}</p><span class="step-days">${days(s.days)}</span></div>
                <div class="step-actions" role="group">
                    ${Object.entries(ACTIONS).map(([key, a]) =>
                        `<button type="button" data-action="${key}"><span aria-hidden="true">${a.icon}</span> ${T(a.name)}</button>`).join('')}
                </div>
                <div class="step-note" aria-live="polite" hidden></div>
            </li>`).join('');
        $('summary').hidden = true;
        $('nextBtn').hidden = true;
        counter();
    }

    function choose(button) {
        const item = button.closest('.step');
        const i = Number(item.dataset.i);
        if (picks[i]) return;
        const step = LEVELS[level].steps[i];
        const action = button.dataset.action;
        const ok = action === step.answer;
        picks[i] = action;

        item.querySelectorAll('button').forEach(b => { b.disabled = true; });
        button.classList.add('picked', ok ? 'good' : 'bad');
        button.insertAdjacentHTML('beforeend', `<small>${ok ? '✓' : '✕'} ${T(UI.yours)}</small>`);
        if (!ok) {
            const right = item.querySelector(`[data-action="${step.answer}"]`);
            right.classList.add('correct');
            right.insertAdjacentHTML('beforeend', `<small>✓ ${T(UI.correct)}</small>`);
        }
        item.classList.add(ok ? 'good' : 'bad');
        if (action === 'remove') item.classList.add('removed');

        const note = item.querySelector('.step-note');
        const more = step.more
            ? ` <a href="${step.more.href}" target="_blank" rel="noopener">${T(step.more.text)} <span aria-hidden="true">↗</span></a>`
            : '';
        note.innerHTML = `<b>${T(ok ? UI.right : UI.wrong)}.</b> ${T(step.why)}${more}`;
        note.hidden = false;
        counter();
        if (picks.filter(Boolean).length === LEVELS[level].steps.length) finishLevel();
    }

    function finishLevel() {
        const steps = LEVELS[level].steps;
        const before = sum(steps.map(s => s.days));
        const mine = sum(steps.map((s, i) => spent(s, picks[i])));
        const best = sum(steps.map(s => spent(s, s.answer)));
        const correct = steps.filter((s, i) => picks[i] === s.answer).length;
        // Нужный шаг убрали или отдали системе — процедура «быстрая», но сломанная
        const broken = steps.filter((s, i) => s.answer === 'keep' && picks[i] !== 'keep').length;
        log.push({ title: LEVELS[level].title, before, mine, best, correct, total: steps.length, broken });

        const warning = broken ? `<p class="warn">⚠️ ${T(L(`Адам қажет ${broken} қадам алынып тасталды немесе жүйеге берілді: мерзім қысқарғанымен, процедура бұзылды.`,
            `Шагов, где нужен человек, убрано или отдано системе: ${broken}. Срок короче, но процедура сломана.`))}</p>` : '';
        $('summary').innerHTML = `
            <h3>${correct} / ${steps.length} · ${T(L('дұрыс шешім', 'верных решений'))}</h3>
            <dl class="compare">
                <div><dt>${T(L('Болған', 'Было'))}</dt><dd>${days(before)}</dd></div>
                <div><dt>${T(L('Сіздің нұсқаңыз', 'У вас'))}</dt><dd>${days(mine)}</dd></div>
                <div><dt>${T(L('Дұрыс нұсқа', 'Правильный вариант'))}</dt><dd>${days(best)}</dd></div>
            </dl>${warning}`;
        $('summary').hidden = false;
        const next = $('nextBtn');
        next.innerHTML = T(level === LEVELS.length - 1 ? UI.finish : UI.nextLevel);
        next.hidden = false;
        next.focus({ preventScroll: true });
        next.scrollIntoView({ block: 'nearest' });
    }

    function next() {
        if (level === LEVELS.length - 1) return showResult();
        level++;
        showLevel();
        window.scrollTo(0, 0);
    }

    function showResult() {
        const correct = sum(log.map(r => r.correct));
        const broken = sum(log.map(r => r.broken));
        const score = Math.round(correct / TOTAL * 100);
        const verdict = !broken && score >= 90 ? L('Сіз артық қадамды бірден көресіз', 'Вы видите лишние шаги насквозь')
            : broken ? L('Қысқарту кезінде керектісі де кетті', 'Вместе с лишним ушло и нужное')
            : L('Жақсы бастама, тағы да қарап шығыңыз', 'Хорошее начало, посмотрите ещё раз');
        try {
            const best = parseInt(localStorage.getItem('steps_game_best'), 10);
            if (isNaN(best) || score > best) localStorage.setItem('steps_game_best', String(score));
        } catch (e) { /* без сохранения результата */ }

        const rows = log.map(r => `<li class="${r.broken ? 'bad' : r.correct === r.total ? 'good' : 'mid'}">
            <b>${T(r.title)}: ${r.correct} / ${r.total}</b>
            <small>${T(L('Болған', 'Было'))} ${days(r.before)} → ${T(L('сізде', 'у вас'))} ${days(r.mine)} (${T(L('дұрысы', 'правильно'))} ${days(r.best)})</small></li>`).join('');

        $('result').innerHTML = `
            <div class="score">${score}%</div>
            <h2 class="verdict" tabindex="-1">${T(verdict)}</h2>
            <ul class="review">${rows}</ul>
            <h3 class="rule-head">${T(L('Өз бөліміңізде тексеріңіз', 'Проверьте у себя'))}</h3>
            <p>${T(L('Бір процедураны алып, әр қадамға сұрақ қойыңыз: ол азамат үшін нәтижені өзгерте ме? Нақты процедурада заң талаптары шешуші.',
                     'Возьмите одну процедуру и про каждый шаг спросите: меняет ли он результат для гражданина? В настоящей процедуре решают требования закона.'))}</p>
            <div class="actions">
                <button type="button" class="btn btn-primary" id="againBtn">${T(L('Қайта өту', 'Пройти ещё раз'))}</button>
                <a class="btn btn-line" href="../lectures/ai-new-role-gov-lecture.html?v=d69788d0">${T(L('Дәрісті оқу →', 'Читать лекцию →'))}</a>
                <a class="btn btn-line" href="../index.html?v=d69788d0#trainers">${T(L('Басқа тренажерлер', 'Другие тренажёры'))}</a>
            </div>`;
        $('againBtn').addEventListener('click', start);
        $('play').hidden = true;
        $('result').hidden = false;
        window.scrollTo(0, 0);
        $('result').querySelector('.verdict').focus({ preventScroll: true });
    }

    function start() {
        level = 0;
        log = [];
        $('intro').hidden = true;
        $('result').hidden = true;
        $('play').hidden = false;
        showLevel();
        window.scrollTo(0, 0);
    }

    document.addEventListener('DOMContentLoaded', () => {
        $('startBtn').addEventListener('click', start);
        $('nextBtn').addEventListener('click', next);
        $('list').addEventListener('click', e => {
            const button = e.target.closest('button[data-action]');
            if (button) choose(button);
        });
    });
})();
