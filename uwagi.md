# DESIGN

## Pierwszy prompt - dolne taby

Stwórz w mojej aplikacji React Native + Expo dolną nawigację (Bottom Tabs) z 4 zakładkami. Każda zakładka ma prowadzić do osobnego ekranu. Nie generuj zawartości ekranów – przygotuj tylko strukturę i nawigację, a nazwy ekranów pozostaw jako placeholdery, które sam uzupełnię.
w bottom tabs ustaw:

ikony z @expo/vector-icons (dowolne placeholdery)
aktywny kolor np. #f56900
nieaktywne ikony w kolorze gray
w pliku index.tsx zaimportuj i uruchom nawigację

## Pierwszy prompt - home - sliders

po przesunięciu dalej na ostatnim ekranie, nie przechodzimy do ekranu recipes,
po przeanalizowaniu warunku chat naniósł poprawkę

## Prompt - lista przepisów

drugi prompt bardzo trafny, stworzenie listy na podstawie istniejących już struktur - typów i listy przepisów
problem był z headerem - 'przpisy' nie prosiłem o niego - łatwe usunięcie prostym poleceniem ale i tak nie prosiłem o to

## Prompt - lista przepisów - filtry

po kolei

- dodanie searcha
- dodanie filtrów typu przepisu - śniadanie obiad kolacja
- dodanie filtrów czasu przygotowania
  dodać - niech filtry się chowają z przewinięciem listy
- filtry się poprawnie chowają - jest git
- infinite scroll bardzo odbrze działa nawet z filtrami

## Prompt - lista zakupów

- działa po pierwszym promptcie wraz z walidacją, wszytsko poprawnie, klolorystyka dobrana pod apliakcję

## Prompt - lista zakupów - dodanie zakupów z przepisu

- dodanie listy składników do listy zakupów z opisu przepisu wraz z alertem potwierdzającym dodanie składników - działa poprawnie

## Prompt - ustawienia

poprawna walidacja maila i imienie a i nazwiska, ładny alert
dodanie zgłoszenie dobrze działa, bpoprawna logika,
wygląda to przyjemnie
alert wysłania działa poprawnie
input zgłoszenia nie liczy znakow - jest limit 500 znaków i można wpisać ich wiecej

## poprawka ustawiń

poprawnie naniesiona poprawka
reszta działa jak działała

## modyfikacja szczegółów przepisu - zmiana na modal

modal nie jest modalem XD - ekran szczegółów przepisu nie jest modalem, jest udawany,
nie wychodzi od dołu
można zamknąć tylko za pomocą przycisku 'X'
ma ogromny margines pod przyciskiem "dodaj skłądniki...'

chat zaimplementował ekran udający modal, udawał modal css-em dodał jakieś belki górne itp

doinstalowana biblioteka poprawiła ekrna na prawdziwy modal - problem w tym że nie mogę scrollowac

## kolejny prompt - poprawa scrolla w modalu i styli

zadziałało po kilku mniejszych promptach
