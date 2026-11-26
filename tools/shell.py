# -*- coding: utf-8 -*-
"""Общие шапка и подвал всех страниц сайта и номера версий в ссылках.

Запускайте из корня проекта после ЛЮБОЙ правки страниц, стилей или скриптов:

    python tools/shell.py

1. Заменяет всё между метками <!-- shell:top --> ... <!-- /shell:top -->
   и <!-- shell:bottom --> ... <!-- /shell:bottom --> на страницах в корне, в trainers/ и в lectures/.
   Меню и подвал правятся здесь. Страницы без меток (zhaloba.html) шапку не получают.
2. Дописывает ко всем внутренним ссылкам на .html, .css и .js номер версии (?v=1a2b3c4d).
   Версия вычисляется из содержимого сайта: что-то изменилось — меняется и номер, и браузер
   посетителя скачивает свежие файлы вместо сохранённых в кэше.
"""
import hashlib
import io
import os
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = sorted(ROOT.glob("*.html")) + sorted(ROOT.glob("trainers/*.html")) + sorted(ROOT.glob("lectures/*.html"))
STYLES = sorted(ROOT.glob("assets/css/*.css"))
SCRIPTS = sorted(ROOT.glob("assets/js/*.js"))

VERSION = re.compile(r"\?v=[0-9a-f]{8}")
# Строка в кавычках, которая выглядит как относительный путь к странице, стилю или скрипту
LINK = re.compile(r"""(?P<quote>["'])(?P<path>(?:\.\./)*(?:[\w-]+/)*[\w-]+(?:\.min)?\.(?:html|css|js))"""
                  r"""(?:\?v=[0-9a-f]{8})?(?P<anchor>#[\w-]*)?(?P=quote)""")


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


def read(path):
    return io.open(path, encoding="utf-8", newline="").read()


def with_shell(page, text):
    """Подставляет шапку и подвал. Страницу без меток возвращает как есть."""
    eol = "\r\n" if "\r\n" in text else "\n"
    for name, build in (("top", top), ("bottom", bottom)):
        pattern = re.compile(rf"(<!-- shell:{name} -->).*?([ \t]*<!-- /shell:{name} -->)", re.S)
        if pattern.search(text):
            block = build(page).replace("\n", eol)
            text = pattern.sub(lambda m: f"{m.group(1)}{eol}{block}{eol}{m.group(2)}", text, count=1)
    return text


def site_version(contents):
    """Один номер на весь сайт: от содержимого без самих номеров версий и без различий в переводах строк."""
    digest = hashlib.sha256()
    for path in sorted(contents, key=lambda p: p.relative_to(ROOT).as_posix()):
        clean = VERSION.sub("", contents[path]).replace("\r\n", "\n")
        digest.update(path.relative_to(ROOT).as_posix().encode())
        digest.update(clean.encode())
    return digest.hexdigest()[:8]


def with_versions(path, text, version):
    # Пути в скриптах отсчитываются от страницы, которая их подключает: из корня или из trainers/
    bases = [ROOT, ROOT / "trainers"] if path.suffix == ".js" else [path.parent]

    def add(m):
        if not any((base / m["path"]).is_file() for base in bases):
            return m[0]
        return f"{m['quote']}{m['path']}?v={version}{m['anchor'] or ''}{m['quote']}"

    return LINK.sub(add, text)


def main():
    original = {path: read(path) for path in PAGES + STYLES + SCRIPTS}
    contents = dict(original)
    for page in PAGES:
        contents[page] = with_shell(page, contents[page])

    version = site_version(contents)
    changed = 0
    for path, text in contents.items():
        # Стили ссылаются только на шрифты, а чужую минифицированную библиотеку не трогаем
        if path.suffix != ".css" and not path.name.endswith(".min.js"):
            text = with_versions(path, text, version)
        if text != original[path]:
            io.open(path, "w", encoding="utf-8", newline="").write(text)
            print(f"{path.relative_to(ROOT).as_posix()}: обновлён")
            changed += 1
    print(f"Версия {version}, изменено файлов: {changed}")


if __name__ == "__main__":
    main()
