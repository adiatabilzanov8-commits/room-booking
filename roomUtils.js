export function searchRooms(rooms, query) {
    const searchText = query.toLowerCase().trim();

    return rooms.filter(room =>
        room.name.toLowerCase().includes(searchText) ||
        String(room.id).includes(searchText)
    );
}

export function filterByCapacity(rooms, minCapacity) {
    return rooms.filter(room =>
        room.capacity >= minCapacity
    );
}