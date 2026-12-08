export function isRoomAvailable(bookings, candidate) {
    return !bookings.some(booking => {
        if (
            booking.roomId !== candidate.roomId ||
            booking.date !== candidate.date
        ) {
            return false;
        }

        return (
            candidate.startTime < booking.endTime &&
            candidate.endTime > booking.startTime
        );
    });
}

export function createBooking(rooms, bookings, candidate) {

    const roomExists = rooms.some(
        room => room.id === candidate.roomId
    );

    if (!roomExists) {
        return {
            success: false,
            bookings: bookings,
            error: "Аудитория не найдена"
        };
    }

    if (candidate.startTime >= candidate.endTime) {
        return {
            success: false,
            bookings: bookings,
            error: "Неправильный временной интервал"
        };
    }

    const idExists = bookings.some(
        booking => booking.id === candidate.id
    );

    if (idExists) {
        return {
            success: false,
            bookings: bookings,
            error: "ID бронирования уже существует"
        };
    }

    if (!isRoomAvailable(bookings, candidate)) {
        return {
            success: false,
            bookings: bookings,
            error: "Время пересекается с другой бронью"
        };
    }

    return {
        success: true,
        bookings: [...bookings, candidate],
        error: null
    };
}
import { filterByCapacity } from "../utils/roomUtils.js";

// Отмена бронирования
export function cancelBooking(bookings, id) {
    const exists = bookings.some(
        booking => booking.id === id
    );

    if (!exists) {
        return {
            success: false,
            bookings: bookings,
            error: "Бронирование не найдено"
        };
    }

    return {
        success: true,
        bookings: bookings.filter(
            booking => booking.id !== id
        ),
        error: null
    };
}

// Поиск свободных аудиторий
export function findAvailableRooms(
    rooms,
    bookings,
    minCapacity,
    date,
    startTime,
    endTime
) {
    const suitableRooms = filterByCapacity(
        rooms,
        minCapacity
    );

    return suitableRooms.filter(room => {
        const candidate = {
            roomId: room.id,
            date: date,
            startTime: startTime,
            endTime: endTime
        };

        return (
            startTime < endTime &&
            isRoomAvailable(bookings, candidate)
        );
    });
}