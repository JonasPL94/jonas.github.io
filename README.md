# Finanse domowe — samodzielna aplikacja (PWA)

Pliki: `index.html` (aplikacja), `config.js` (konfiguracja), `manifest.webmanifest` i `sw.js` (instalacja i praca offline), ikony.

## 1. Hosting (darmowy, ~5 min)
Aplikacja instaluje się na telefonie tylko z adresu HTTPS. Wgraj cały folder na dowolny darmowy hosting statyczny, np. GitHub Pages, Cloudflare Pages lub Netlify (przeciągnij folder). Sprawdź aktualne warunki wybranego dostawcy.

## 2. Synchronizacja dla dwóch osób (Firebase)
Bez tego kroku aplikacja działa lokalnie: dane są tylko w jednej przeglądarce na jednym telefonie.
1. Na console.firebase.google.com utwórz projekt (bez Analytics).
2. **Build → Firestore Database → Create database** (tryb produkcyjny, region w Europie).
3. **Build → Authentication → Sign-in method → Email/Password → włącz.** Zakładka Users → **Add user**: dodaj konta dla siebie i Kingi (e-mail + hasło).
4. W Firestore → **Rules** wklej i opublikuj (podmień adresy na Wasze):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null
        && request.auth.token.email in ["kacper@example.com", "kinga@example.com"];
    }
  }
}
```
5. **Project settings → Your apps → Web (</>)** → skopiuj obiekt konfiguracji i wklej do `config.js` w miejsce `null`. Wgraj plik ponownie na hosting.
6. Jeśli logowanie zgłosi błąd domeny: Authentication → Settings → Authorized domains → dodaj domenę hostingu.

Klucz `apiKey` w konfiguracji nie jest sekretem. Ochronę danych zapewniają reguły z punktu 4 i logowanie.

## 3. Instalacja na Androidzie
Otwórz adres w Chrome → menu ⋮ → **Zainstaluj aplikację** (albo „Dodaj do ekranu głównego”). Aplikacja otwiera się w osobnym oknie, bez paska przeglądarki.

## 4. Opcjonalnie: plik APK
Na pwabuilder.com wpisz adres hostingu i wybierz pakiet na Androida. Do własnego użytku wystarczy instalacja z kroku 3.

## Uwagi
- Po aktualizacji plików nowa wersja pojawia się po drugim otwarciu aplikacji (cache).
- Brak eksportu danych. Zrób kopię przed intensywnym używaniem.
