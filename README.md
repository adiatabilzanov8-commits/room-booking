# Room Booking System

## Описание проекта

Бұл жоба университет аудиторияларын брондауға арналған консольдік жүйе.

Бағдарлама аудиторияларды іздеуге, сыйымдылығы бойынша сүзгілеуге, бос уақытты тексеруге және брондау жасауға мүмкіндік береді.

## Қолданылған технологиялар

- JavaScript
- Node.js
- ES Modules

## Файлдық құрылым

- data/data.js
- utils/roomUtils.js
- services/bookingService.js
- main.js
- package.json
- architecture.md

## Бағдарламаны іске қосу

1. Node.js орнату.
2. Жобаның папкасын ашу.
3. Терминалды іске қосу.
4. Келесі команданы орындау:

bash
node main.js


## Функциялар

- searchRooms() — аудиторияларды іздеу.
- filterByCapacity() — сыйымдылығы бойынша сүзгілеу.
- isRoomAvailable() — қолжетімділікті тексеру.
- createBooking() — брондау жасау.
- cancelBooking() — брондауды жою.
- findAvailableRooms() — бос аудиторияларды іздеу.