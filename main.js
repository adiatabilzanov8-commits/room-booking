import { rooms, bookings } from "./data/data.js";

import {
    searchRooms,
    filterByCapacity
} from "./utils/roomUtils.js";

import {
    createBooking,
    cancelBooking,
    findAvailableRooms
} from "./services/bookingService.js";

console.log("===== ROOM BOOKING SYSTEM =====");

// 1. Поиск аудитории
console.log("\n1. ПОИСК АУДИТОРИИ");
console.log("Ожидаемый результат: аудитория 301");
console.log("Фактический результат:", searchRooms(rooms, "301"));

// 2. Фильтрация по вместимости
console.log("\n2. ФИЛЬТРАЦИЯ ПО ВМЕСТИМОСТИ");
console.log("Ожидаемый результат: аудитории 301 и 502");
console.log("Фактический результат:", filterByCapacity(rooms, 30));

// 3. Проверка пересечения времени
console.log("\n3. ПЕРЕСЕЧЕНИЕ ВРЕМЕНИ");
const overlapResult = createBooking(rooms, bookings, {
    id: 2,
    roomId: 1,
    studentName: "John",
    date: "2026-12-10",
    startTime: "09:30",
    endTime: "10:30"
});
console.log("Ожидаемый результат: отказ");
console.log("Фактический результат:", overlapResult);

// 4. Успешное бронирование
console.log("\n4. СВОБОДНОЕ ВРЕМЯ");
const successResult = createBooking(rooms, bookings, {
    id: 3,
    roomId: 1,
    studentName: "Mike",
    date: "2026-12-10",
    startTime: "11:30",
    endTime: "12:00"
});
console.log("Ожидаемый результат: успех");
console.log("Фактический результат:", successResult);

// 5. Бронирование другой аудитории
console.log("\n5. ДРУГАЯ АУДИТОРИЯ");
const otherRoomResult = createBooking(rooms, bookings, {
    id: 4,
    roomId: 2,
    studentName: "Anna",
    date: "2026-12-10",
    startTime: "10:00",
    endTime: "11:30"
});
console.log("Ожидаемый результат: успех");
console.log("Фактический результат:", otherRoomResult);

// 6. Неправильное время
console.log("\n6. НЕПРАВИЛЬНОЕ ВРЕМЯ");
const wrongTimeResult = createBooking(rooms, bookings, {
    id: 5,
    roomId: 1,
    studentName: "Alex",
    date: "2026-12-10",
    startTime: "11:00",
    endTime: "10:00"
});
console.log("Ожидаемый результат: отказ");
console.log("Фактический результат:", wrongTimeResult);

// 7. Несуществующая аудитория
console.log("\n7. НЕСУЩЕСТВУЮЩАЯ АУДИТОРИЯ");
const missingRoomResult = createBooking(rooms, bookings, {
    id: 6,
    roomId: 999,
    studentName: "David",
    date: "2026-12-10",
    startTime: "10:00",
    endTime: "11:30"
});
console.log("Ожидаемый результат: отказ");
console.log("Фактический результат:", missingRoomResult);

// 8. Поиск свободных аудиторий
console.log("\n8. СВОБОДНЫЕ АУДИТОРИИ");
const availableRooms = findAvailableRooms(
    rooms,
    bookings,
    25,
    "2026-12-10",
    "12:00",
    "13:00"
);
console.log("Фактический результат:", availableRooms);

// 9. Отмена бронирования
console.log("\n9. ОТМЕНА БРОНИРОВАНИЯ");
const cancelResult = cancelBooking(bookings, 1);
console.log("Фактический результат:", cancelResult);

console.log("\n===== ПРОГРАММА ЗАВЕРШЕНА =====");