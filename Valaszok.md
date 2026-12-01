# Válaszok a feladat kérdéseire

1. Mi a különbség a User és a Customer tábla között?
   A `User` tábla a bolt működtetéséért felelős felhasználókat (például admin, dolgozó) tárolja, akik belépnek a rendszerbe és rendelkeznek jelszóval. A `Customer` tábla a vásárlókat (vevőket) tárolja elérhetőségi és szállítási adatokkal (később hozzájuk kapcsolódnak a rendelések), és nincs jelszavuk.

2. Miért kell a User modellnek defaultScope, és miért nem kell a Customernek?
   A `User` modell jelszó-hashet tárol, ezért a `defaultScope` alapértelmezettként elrejti a `password` mezőt a lekérdezések eredményéből, így véletlenül sem kerül ki (belépéshez pedig a `withPassword` scope-pal explicit módon lekérhető). A `Customer` modell nem tárol jelszót vagy érzékeny hitelesítési adatot, így nincs szükség ilyen alapértelmezett kizárásra.

3. Mi történik, ha kitörlöd a MYSQL_HOST sort a .env-ből? Próbáld ki!
   Mivel a `src/config/index.js`-ben megadtunk alapértelmezett értéket (`process.env.MYSQL_HOST || 'localhost'`), a konfiguráció továbbra is `'localhost'`-tal fog működni. Ha nem lenne alapértelmezett érték (vagy hibás hostot adnánk meg), a MySQL-hez való kapcsolódás sikertelen lenne / hibát dobna.

4. Miért nem duplikál a seed, ha kétszer futtatod?
   Mert a `findOrCreate` metódust használjuk a megadott keresőfeltételekkel (`email` a `User` és `Customer` esetén, `name` a `Product` esetén). Ha az adott rekord már létezik az adatbázisban, a Sequelize nem hoz létre új sort, így a második futtatáskor `0` új sor jön létre.