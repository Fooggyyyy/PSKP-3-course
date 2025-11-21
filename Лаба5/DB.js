const DB = {
    Table: [],

    async select() { return Promise.resolve(this.Table); },

    async insert(item) {
        const exists = this.Table.some(obj => obj.id === item.id);
        const isValidDate = item.bday instanceof Date && !isNaN(item.bday);
        const isFutureDate = isValidDate && item.bday > new Date();

        if (!item.id || !item.name || !isValidDate)
            return Promise.reject("Неверный формат объекта");

        if (exists)
            return Promise.reject(`Объект с id=${item.id} уже существует`);

        if (isFutureDate)
            return Promise.reject("Дата рождения не может быть в будущем");

        this.Table.push(item);
        return Promise.resolve("Добавлено");
    },

     async update(id, newItem) 
     {
        const index = this.Table.findIndex(obj => obj.id === id);
        const isValidDate = newItem.bday instanceof Date && !isNaN(newItem.bday);
        const isFutureDate = isValidDate && newItem.bday > new Date();

        if (index === -1)
            return Promise.reject(`Объект id=${id} не найден`);

        if (!newItem.name || !isValidDate)
            return Promise.reject("Неверный формат данных");

        if (isFutureDate)
            return Promise.reject("Дата рождения не может быть в будущем");

        this.Table[index] = {
            id: id,
            name: newItem.name,
            bday: newItem.bday
        };
        return Promise.resolve("Обновлено");
    },

    async delete(id) 
    {
        const index = this.Table.findIndex(obj => obj.id === id);

        if (index !== -1) 
        {
            this.Table.splice(index, 1);
            return Promise.resolve("Удалено");
        } 
        else 
            return Promise.reject(`Объект id=${id} не найден`);
    },

    async commit() { return Promise.resolve("Данные закомиченны успешно"); }
};

module.exports = DB;
