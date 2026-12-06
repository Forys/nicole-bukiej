# Przegląd projektu Eleventy

- Zacznij od `src/`, `.eleventy.js` i `package.json`. Sięgnij do `package-lock.json`, gdy zadanie dotyczy dokładnej wersji zależności lub instalacji.
- Przy przeglądzie kodu pomijaj `node_modules/`, `_site/`, `.git/` oraz pliki graficzne w `assets/`. Gdy zadanie wymaga sprawdzenia zależności, wyniku kompilacji lub konkretnej grafiki, odczytaj tylko potrzebne pliki. Stan i historię repozytorium sprawdzaj poleceniami Git.
- Używaj `rg` w katalogu związanym z zadaniem. Przy wyszukiwaniu od katalogu głównego możesz użyć `rg --files --hidden -g '!node_modules/**' -g '!_site/**' -g '!.git/**' -g '!assets/**'`.
- Pliki HTML, `style.css` i `script.js` w katalogu głównym sprawdzaj, gdy zadanie dotyczy starszej wersji serwisu, stron prawnych lub konfiguracji publikacji.
