const Product = {
    getAll: (callback) => {
        let query = 'SELECT * FROM products ORDER BY id ASC';
        global.db.query(query, callback);
    },
    getById: (id, callback) => {
        let query = 'SELECT * FROM products WHERE id = ?';
        global.db.execute(query, [id], callback);
    },
    create: (name, category, price, stock, image, callback) => {
        let query = 'INSERT INTO products(name, category, price, stock, image) VALUES(?, ?, ?, ?, ?)';
        global.db.execute(query, [name, category, price, stock, image], callback);
    },
    update: (id, name, category, price, stock, image, callback) => {
        let query = 'UPDATE products SET name=?, category=?, price=?, stock=?, image=? WHERE id=?';
        global.db.execute(query, [name, category, price, stock, image, id], callback);
    },
    delete: (id, callback) => {
        let query = 'DELETE FROM products WHERE id = ?';
        global.db.execute(query, [id], callback);
    },
    getImage: (id, callback) => {
        let query = 'SELECT image FROM products WHERE id = ?';
        global.db.query(query, [id], callback);
    }
};

module.exports = Product;