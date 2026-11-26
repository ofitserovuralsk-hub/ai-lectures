// Тренажёр «Звонок от руководителя». Основа — лекция о цифровой гигиене.
// Всё считается в браузере. Каждая строка — { kk, ru }.
(function () {
    const L = (kk, ru) => ({ kk, ru });
    const SECONDS = 25;

    // grade: good (2 балла) | mid (1) | bad (0). fatal — атака удалась, игра заканчивается.
    const STEPS = [
        {
            title: L('Таныс дауыс', 'Знакомый голос'),
            channel: L('кіріс қоңырауы', 'входящий звонок'),
            say: [L('Бұл мен. Жиналыста отырмын, ұзақ сөйлесе алмаймын. Көмегіңіз керек, өте шұғыл.',
                    'Это я. Я на совещании, долго говорить не могу. Нужна ваша помощь, очень срочно.')],
            options: [
                { grade: 'mid', text: L('«Иә, тыңдап тұрмын»', '«Да, слушаю вас»'),
                  why: L('Жауап беру — қате емес. Бірақ таныс дауыс әлі ештеңені дәлелдемейді.', 'Ответить — не ошибка. Но знакомый голос ещё ничего не доказывает.') },
                { grade: 'good', text: L('«Сақталған нөміріңізге қазір өзім қайта қоңырау шаламын»', '«Сейчас сам перезвоню вам на сохранённый номер»'),
                  reply: L('Жоқ, ол нөмірге хабарласпаңыз, телефоным отырып қалды! Мына нөмірден сөйлесейік.', 'Нет, на тот не звоните, телефон сел! Давайте по этому номеру.'),
                  why: L('Ең сенімді әрекет. Қайта қоңырау шалуға қарсылық — қауіп белгісі.', 'Самое надёжное действие. Сопротивление перезвону — уже сигнал тревоги.') },
                { grade: 'bad', text: L('«Даусыңыздан таныдым, бәрін істеймін»', '«Узнал вас по голосу, всё сделаю»'),
                  why: L('Дауысты ашық бейнедегі бірнеше секундтық үлгіден клондауға болады.', 'Голос можно клонировать по нескольким секундам из открытого видео.') }
            ]
        },
        {
            title: L('Шұғыл аударым', 'Срочный перевод'),
            channel: L('қоңырау жалғасуда', 'звонок продолжается'),
            say: [L('Сағат 18:00-ге дейін мердігерге төлемді жаңа реквизиттерге аудару керек, әйтпесе келісім бұзылады. Ешкімге айтпаңыз, бұл құпия.',
                    'До 18:00 нужно перевести оплату подрядчику на новые реквизиты, иначе сорвём договор. Никому не говорите, это конфиденциально.')],
            options: [
                { grade: 'bad', text: L('«Жақсы, реквизиттерді айтыңыз»', '«Хорошо, диктуйте реквизиты»'),
                  why: L('Шұғылдық, құпиялылық және басшылық атынан — үш белгі бірден. Бұл шабуылдың классикалық үлгісі.', 'Срочность, секретность и авторитет — все три признака сразу. Это классическая схема атаки.') },
                { grade: 'good', text: L('«Тапсырманы ЭҚАЖ арқылы жіберіңіз, есеп үшін қажет»', '«Пришлите поручение через СЭД, оно нужно для отчётности»'),
                  why: L('Ресми арнаға көшіру алаяқтың сценарийін бұзады: ол қысымды күшейте бастайды.', 'Перевод в официальный канал ломает сценарий мошенника: он начинает давить сильнее.') },
                { grade: 'mid', text: L('«Неге мұнша шұғыл болып қалды?»', '«А почему такая спешка?»'),
                  why: L('Күмәндану дұрыс, бірақ алаяқта дайын түсіндірме бар. Сұрақ тексеруді алмастырмайды.', 'Сомневаться правильно, но объяснение у мошенника готово. Вопрос не заменяет проверку.') }
            ]
        },
        {
            title: L('Қысым', 'Давление'),
            channel: L('даусы қатайды', 'голос становится жёстче'),
            say: [L('Сіз маған сенбейсіз бе? Мен сізге есеп беруім керек пе? Уақыт өтіп жатыр!',
                    'Вы мне не доверяете? Я что, должен перед вами отчитываться? Время идёт!')],
            options: [
                { grade: 'bad', text: L('«Кешіріңіз, қазір істеймін»', '«Извините, сейчас всё сделаю»'),
                  why: L('Қысымның мақсаты — ойлануға уақыт қалдырмау. Басу күшейген сайын тоқтау керек.', 'Цель давления — не дать подумать. Чем сильнее торопят, тем важнее остановиться.') },
                { grade: 'good', text: L('«Тек екеуміз білетін нәрсені сұрайын: өткен Наурызды қайда тойладық?»', '«Спрошу то, что знаем только мы: где мы отмечали прошлый Наурыз?»'),
                  reply: L('Қазір онымен шұғылданатын уақыт емес!', 'Сейчас не до этого!'),
                  why: L('Жеке факт немесе кодтық сөз клондалған дауысқа қарсы жақсы жұмыс істейді. Жауаптан жалтару — белгі.', 'Личный факт или кодовое слово хорошо работают против клона голоса. Уход от ответа — признак подделки.') },
                { grade: 'mid', text: L('«Алдымен бухгалтериямен келісуім керек»', '«Мне сначала нужно согласовать с бухгалтерией»'),
                  reply: L('Бухгалтерияны араластырмаңыз, мен өзім айтамын.', 'Бухгалтерию не впутывайте, я сам им скажу.'),
                  why: L('Басқаларды қосу пайдалы. Бірақ тоқтамай, шешімді екінші тәуелсіз арна арқылы тексеріңіз.', 'Подключать других полезно. Но проверить сам запрос по второму каналу всё равно нужно.') }
            ]
        },
        {
            title: L('Сілтеме', 'Ссылка'),
            channel: L('мессенджердегі хабарлама', 'сообщение в мессенджере'),
            say: [L('Қолжетімділікті растаңыз, әйтпесе төлем өтпейді: <span class="link">egov-kz.verify-login.example</span>',
                    'Подтвердите доступ, иначе платёж не пройдёт: <span class="link">egov-kz.verify-login.example</span>')],
            options: [
                { grade: 'bad', fatal: true, text: L('Сілтемені ашып, логин мен құпия сөзді енгіземін', 'Открыть ссылку и ввести логин и пароль'),
                  why: L('Мекенжайдың соңы — verify-login.example, ал «egov-kz» тек алдамшы бөлігі. Деректер алаяққа кетті.', 'Настоящий адрес — это конец домена: verify-login.example, а «egov-kz» впереди — приманка. Ваши данные ушли мошеннику.') },
                { grade: 'good', text: L('Ашпаймын, домен атауын тексеріп, скриншот жасаймын', 'Не открывать, проверить домен и сделать скриншот'),
                  why: L('Дұрыс: сайттың нақты иесін домен атауының соңы көрсетеді, ал скриншот дәлел болады.', 'Верно: настоящего владельца сайта выдаёт конец доменного имени, а скриншот пригодится как доказательство.') },
                { grade: 'bad', text: L('Әріптесіме жіберемін: «қарашы, бұл вирус па?»', 'Переслать коллеге: «посмотри, это вирус?»'),
                  why: L('Қауіпті сілтемені таратуға болмайды: тек скриншот жіберіңіз.', 'Опасную ссылку нельзя распространять: пересылайте только скриншот.') }
            ]
        },
        {
            title: L('SMS-код', 'Код из SMS'),
            channel: L('қайта қоңырау шалып жатыр', 'снова звонит'),
            say: [L('Сізге код келді ғой? Растау үшін тез айтыңызшы.', 'Вам же пришёл код? Быстро продиктуйте его для подтверждения.')],
            options: [
                { grade: 'bad', fatal: true, text: L('Кодты айтамын', 'Продиктовать код'),
                  why: L('SMS-код — сіздің қолтаңбаңызбен бірдей. Оны ешкімге айтпайды, тіпті басшыға да.', 'Код из SMS — всё равно что ваша подпись. Его не называют никому, даже руководителю.') },
                { grade: 'good', text: L('Бас тартып, трубканы қоямын', 'Отказать и положить трубку'),
                  why: L('Алаяқпен «әшкерелеу» үшін сөйлесудің қажеті жоқ. Жай ғана әңгімені үзіңіз.', 'Не нужно разоблачать мошенника разговором. Просто прервите его.') },
                { grade: 'mid', text: L('«Қандай код? Ол не үшін керек?»', '«Какой код? Зачем он вам?»'),
                  why: L('Кодты бермедіңіз, бұл жақсы. Бірақ әр қосымша секунд алаяқтың пайдасына.', 'Код вы не отдали, это хорошо. Но каждая лишняя секунда разговора играет на мошенника.') }
            ]
        },
        {
            title: L('Қоңыраудан кейін', 'После звонка'),
            channel: L('қоңырау аяқталды', 'звонок завершён'),
            say: [],
            options: [
                { grade: 'bad', text: L('Ештеңе істемеймін, бәрі бітті', 'Ничего не делать: всё уже закончилось'),
                  why: L('Алаяқ келесі әріптесіңізге қоңырау шалуы мүмкін. Хабарламасаңыз, олар дайын болмайды.', 'Мошенник может позвонить следующему коллеге. Если промолчать, он не будет готов.') },
                { grade: 'good', text: L('Скриншоттарды АҚ қызметіне жіберіп, басшыға сақталған нөмірден хабарласамын', 'Передать скриншоты в службу ИБ и позвонить руководителю на сохранённый номер'),
                  why: L('«Алғашқы 30 минут» хаттамасы бойынша: бірінші 10 минутта АҚ қызметіне, ал тексеру — тәуелсіз арна арқылы.', 'Именно так по протоколу «первых 30 минут»: в течение 10 минут в ИБ, проверка — по независимому каналу.') },
                { grade: 'bad', text: L('Жеке парақшама ескерту жазамын', 'Написать предупреждение на личной странице'),
                  why: L('Ведомство атынан ресми жауапты тек баспасөз қызметі береді.', 'Официальное опровержение от имени ведомства делает только пресс-служба.') }
            ]
        }
    ];

    const POINTS = { good: 2, mid: 1, bad: 0 };
    const RISK = { good: 0, mid: 12, bad: 30 };
    const UI = {
        mark: { good: L('Дұрыс', 'Верно'), mid: L('Жартылай дұрыс', 'Можно лучше'), bad: L('Қауіпті', 'Опасно') },
        icon: { good: '✓', mid: '!', bad: '✕' },
        yours: L('Сіздің жауабыңыз', 'Ваш ответ'),
        correct: L('Дұрыс жауап', 'Правильный ответ'),
        next: L('Әрі қарай →', 'Дальше →'),
        finish: L('Нәтижені көру →', 'Посмотреть результат →'),
        left: L('Қалған уақыт: {n} сек', 'Осталось: {n} сек'),
        late: L('Сізді асықтырып жатыр. Бірақ жақсылап ойланыңыз.', 'Вас торопят. Но подумайте как следует.'),
        hurry: L('Үнсіз қалдыңыз ба? Тезірек!', 'Что вы молчите? Быстрее!')
    };

    const $ = id => document.getElementById(id);
    const T = s => `<span class="lang-kk">${s.kk}</span><span class="lang-ru">${s.ru}</span>`;
    const fill = (s, n) => L(s.kk.replace('{n}', n), s.ru.replace('{n}', n));

    let step = 0, risk = 0, history = [], clock = null, useTimer = true;

    function message(kind, content) {
        const el = document.createElement('div');
        el.className = 'msg ' + kind;
        el.innerHTML = T(content);
        $('chat').appendChild(el);
        $('chat').scrollTop = $('chat').scrollHeight;
    }

    function shuffle(list) {
        const a = list.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function setRisk(value) {
        risk = Math.min(100, value);
        const bar = $('riskBar');
        bar.style.width = Math.max(4, risk) + '%';
        bar.style.backgroundColor = risk >= 60 ? 'var(--bad)' : risk >= 30 ? 'var(--gold)' : 'var(--accent)';
    }

    function stopClock() { clearInterval(clock); clock = null; }

    // Таймер только давит, как настоящий звонок: баллы за промедление не снимаются.
    function startClock() {
        stopClock();
        $('timer').hidden = !useTimer;
        if (!useTimer) return;
        let left = SECONDS;
        const bar = $('timeBar');
        $('timer').classList.remove('late');
        bar.style.transition = 'none';
        bar.style.width = '100%';
        void bar.offsetWidth;
        bar.style.transition = '';
        $('timeText').innerHTML = T(fill(UI.left, left));
        clock = setInterval(() => {
            left--;
            bar.style.width = (left / SECONDS * 100) + '%';
            if (left > 0) {
                $('timeText').innerHTML = T(fill(UI.left, left));
                return;
            }
            stopClock();
            $('timer').classList.add('late');
            $('timeText').innerHTML = T(UI.late);
            if (STEPS[step].say.length) message('them', UI.hurry);
        }, 1000);
    }

    function showStep() {
        const s = STEPS[step];
        $('channel').innerHTML = T(s.channel);
        $('stepNo').textContent = (step + 1) + ' / ' + STEPS.length;
        message('system', s.title);
        s.say.forEach(line => message('them', line));
        $('feedback').hidden = true;
        $('nextBtn').hidden = true;
        const box = $('choices');
        box.innerHTML = '';
        shuffle(s.options).forEach(option => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'choice';
            b.dataset.grade = option.grade;
            b.innerHTML = T(option.text);
            b.addEventListener('click', () => choose(option, b));
            box.appendChild(b);
        });
        // На телефоне варианты под «телефоном»: возвращаемся к началу, чтобы новое сообщение было видно
        if (window.innerWidth <= 820) $('play').scrollIntoView({ block: 'start', behavior: 'auto' });
        startClock();
    }

    // Подпись над вариантом: понятна и без различения цветов
    function tagChoice(button, icon, label) {
        button.insertAdjacentHTML('afterbegin',
            `<span class="choice-mark"><span aria-hidden="true">${icon}</span> ${T(label)}</span>`);
    }

    function choose(option, button) {
        stopClock();
        $('choices').querySelectorAll('button').forEach(b => { b.disabled = true; });
        button.classList.add('picked', option.grade);
        tagChoice(button, UI.icon[option.grade], UI.yours);
        // Ошиблись или ответили не лучшим образом — сразу показываем, что нужно было выбрать
        if (option.grade !== 'good') {
            const right = $('choices').querySelector('.choice[data-grade="good"]');
            right.classList.add('correct');
            tagChoice(right, UI.icon.good, UI.correct);
        }
        history.push({ step: STEPS[step], option });
        message('me', option.text);
        if (option.reply) message('them', option.reply);
        setRisk(option.fatal ? 100 : risk + RISK[option.grade]);

        const fb = $('feedback');
        fb.className = 'feedback ' + option.grade;
        fb.innerHTML = `<b>${T(UI.mark[option.grade])}</b>${T(option.why)}`;
        fb.hidden = false;

        const last = option.fatal || step === STEPS.length - 1;
        const next = $('nextBtn');
        next.innerHTML = T(last ? UI.finish : UI.next);
        next.hidden = false;
        next.onclick = () => {
            if (last) return showResult(Boolean(option.fatal));
            step++;
            showStep();
        };
        next.focus({ preventScroll: true });
        if (window.innerWidth <= 820) fb.scrollIntoView({ block: 'nearest' });
    }

    function showResult(failed) {
        const got = history.reduce((sum, h) => sum + POINTS[h.option.grade], 0);
        const score = Math.round(got / (STEPS.length * 2) * 100);
        const dangerous = history.some(h => h.option.grade === 'bad');

        let verdict;
        if (failed) verdict = L('Шабуыл сәтті болды', 'Атака удалась');
        else if (!dangerous && score >= 84) verdict = L('Алаяқ ештеңе ала алмады', 'Мошенник ушёл ни с чем');
        else if (score >= 50) verdict = L('Бұл жолы өттіңіз, бірақ осал тұстар бар', 'Пронесло, но слабые места есть');
        else verdict = L('Қауіп өте жоғары болды', 'Вы были на волоске');

        try {
            const best = parseInt(localStorage.getItem('call_game_best'), 10);
            if (isNaN(best) || score > best) localStorage.setItem('call_game_best', String(score));
        } catch (e) { /* без сохранения результата */ }

        const review = history.map(h => {
            const right = h.step.options.find(o => o.grade === 'good');
            const fix = h.option === right ? '' :
                `<p class="right">✓ <b>${T(UI.correct)}:</b> ${T(right.text)}</p>`;
            return `<li class="${h.option.grade}"><b>${T(h.step.title)}: ${T(UI.mark[h.option.grade])}</b>
             <small>${T(UI.yours)}: ${T(h.option.text)}</small>${T(h.option.why)}${fix}</li>`;
        }).join('');

        const protocol = [
            L('Байланысты тоқтатыңыз: сілтемеге өтпеңіз, трубканы қойыңыз.', 'Остановите общение: не переходите по ссылкам, положите трубку.'),
            L('Тіркеңіз: скриншот жасаңыз.', 'Зафиксируйте: сделайте скриншот.'),
            L('Сілтемеге бассаңыз — құрылғыны интернеттен ажыратыңыз.', 'Если нажали ссылку — отключите устройство от интернета.'),
            L('Тәуелсіз арна арқылы тексеріңіз: сақталған нөмірге қоңырау шалыңыз.', 'Проверьте по независимому каналу: позвоните на сохранённый номер.'),
            L('10 минут ішінде АҚ қызметіне хабарлаңыз.', 'В течение 10 минут сообщите в службу ИБ.')
        ].map(x => `<li>${T(x)}</li>`).join('');

        $('result').innerHTML = `
            <div class="score">${score}%</div>
            <h2 class="verdict" tabindex="-1">${T(verdict)}</h2>
            <ul class="review">${review}</ul>
            <h3>${T(L('«Алғашқы 30 минут» ережесі', 'Правило первых 30 минут'))}</h3>
            <ol class="protocol">${protocol}</ol>
            <div class="actions">
                <button type="button" class="btn btn-primary" id="againBtn">${T(L('Қайта өту', 'Пройти ещё раз'))}</button>
                <a class="btn btn-line" href="../lectures/digital-defense-gov-lecture.html?v=d69788d0">${T(L('Дәрісті оқу →', 'Читать лекцию →'))}</a>
                <a class="btn btn-line" href="../index.html?v=d69788d0#trainers">${T(L('Басқа тренажерлер', 'Другие тренажёры'))}</a>
            </div>`;
        $('againBtn').addEventListener('click', start);
        $('play').hidden = true;
        $('result').hidden = false;
        window.scrollTo(0, 0);
        $('result').querySelector('.verdict').focus({ preventScroll: true });
    }

    function start() {
        step = 0;
        history = [];
        useTimer = $('timerOn').checked;
        $('chat').innerHTML = '';
        setRisk(0);
        $('intro').hidden = true;
        $('result').hidden = true;
        $('play').hidden = false;
        window.scrollTo(0, 0);
        showStep();
    }

    document.addEventListener('DOMContentLoaded', () => $('startBtn').addEventListener('click', start));
})();
