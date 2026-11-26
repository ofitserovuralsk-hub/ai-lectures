# -*- coding: utf-8 -*-
"""Общие шапка и подвал всех страниц сайта.

Правите меню или подвал здесь и запускаете из корня проекта:

    python tools/shell.py

Скрипт заменяет всё между метками <!-- shell:top --> ... <!-- /shell:top -->
и <!-- shell:bottom --> ... <!-- /shell:bottom --> на страницах в корне, в trainers/ и в lectures/.
Остальное содержимое страниц не трогает. Страницы без меток (zhaloba.html) пропускаются.
"""
import io
import os
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = sorted(ROOT.glob("*.html")) + sorted(ROOT.glob("trainers/*.html")) + sorted(ROOT.glob("lectures/*.html"))


def T(kk, ru):
    return f'<span class="lang-kk">{kk}</span><span class="lang-ru">{ru}</span>'


# (путь от корня проекта, якорь, подписи KK/RU)
NAV = [
    ("index.html", "#trainers", ("Тренажерлер", "Тренажёры")),
    ("index.html", "#lectures", ("Дәрістер", "Лекции")),
    ("ai-test.html", "", ("Тест", "Тест")),
    ("videos.html", "", ("Бейнесабақтар", "Видео")),
    ("o-lektore.html", "", ("Дәріскер туралы", "О лекторе")),
]

MOON = ('<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
        'aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>')


def link(page, target):
    return os.path.relpath(ROOT / target, page.parent).replace(os.sep, "/")


def top(page):
    def item(path, anchor, name):
        current = ' aria-current="page"' if not anchor and page == ROOT / path else ""
        return f'                <a href="{link(page, path)}{anchor}"{current}>{T(*name)}</a>'

    items = "\n".join(item(*entry) for entry in NAV)
    return f'''    <header class="top">
        <div class="wrap">
            <a class="logo" href="{link(page, "index.html")}"><i></i>{T("Офицеров / ЖИ", "Офицеров / ИИ")}</a>
            <nav class="nav">
{items}
            </nav>
            <div class="tools">
                <div class="seg" role="group" aria-label="Тіл / Язык">
                    <button type="button" data-set-lang="kk">ҚАЗ</button>
                    <button type="button" data-set-lang="ru">RU</button>
                </div>
                <button type="button" class="icon-btn" id="themeBtn" aria-label="Қараңғы тақырып / Тёмная тема">
                    {MOON}
                </button>
            </div>
        </div>
    </header>'''


def bottom(page):
    return f'''    <div class="ornament" aria-hidden="true"></div>
    <footer>
        <div class="wrap">&copy; 2026 {T("Офицеров Сергей. Барлық құқықтар қорғалған.", "Офицеров Сергей. Все права защищены.")}</div>
    </footer>'''


def apply(page):
    text = io.open(page, encoding="utf-8", newline="").read()
    eol = "\r\n" if "\r\n" in text else "\n"
    new = text
    for name, build in (("top", top), ("bottom", bottom)):
        pattern = re.compile(rf"(<!-- shell:{name} -->).*?([ \t]*<!-- /shell:{name} -->)", re.S)
        if not pattern.search(new):
            return None
        block = build(page).replace("\n", eol)
        new = pattern.sub(lambda m: f"{m.group(1)}{eol}{block}{eol}{m.group(2)}", new, count=1)
    if new != text:
        io.open(page, "w", encoding="utf-8", newline="").write(new)
    return new != text


if __name__ == "__main__":
    for page in PAGES:
        result = apply(page)
        status = "нет меток" if result is None else "обновлена" if result else "без изменений"
        print(f"{page.relative_to(ROOT).as_posix()}: {status}")
