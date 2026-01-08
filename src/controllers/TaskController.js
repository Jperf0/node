function option(req, res) {
    req.getConnection((error, conexion) => {
        conexion.query('SELECT * FROM task', (error, registros) => {
            if (error) {
                res.json(error);
            }
            console.log(registros);
            res.render('tasks/option', { registros });
        });
    });
}

function create(req, res) {
    res.render("tasks/create");
}

function store(req, res) {
    const data = {
        title: req.body.title || req.body.titulo || '',
        description: req.body.description || req.body.descripcion || ''
    };

    req.getConnection((error, conexion) => {
        conexion.query('INSERT INTO task SET ?', [data], (error, renglones) => {
            console.log(renglones);
            res.redirect('/tasks');
        });
    });
}

function destroy(req, res) {
    const id = req.body.id;

    req.getConnection((error, conexion) => {
        conexion.query('DELETE FROM task WHERE id = ?', [id], (error, registros) => {
            if (error) {
                res.json(error);
            }
            console.log(registros);
            res.redirect('/tasks');
        });
    });
}

function edit(req, res) {
    const id = req.params.id;

    req.getConnection((error, conexion) => {
        conexion.query('SELECT * FROM task WHERE id = ?', [id], (error, registros) => {
            if (error) {
                res.json(error);
            }
            console.log(registros);
            res.render('tasks/edit', { registros });
        });
    });
}

function update(req, res) {
    const id = req.params.id;
    const data = {
        title: req.body.title || req.body.titulo || '',
        description: req.body.description || req.body.descripcion || ''
    };

    req.getConnection((error, conexion) => {
        conexion.query('UPDATE task SET ? WHERE id = ?', [data, id], (error, renglones) => {
            if (error) {
                res.json(error);
            }
            console.log(renglones);
            res.redirect('/tasks');
        });
    });
}

module.exports = {
    option: option,
    create: create,
    store: store,
    destroy: destroy,
    edit: edit,
    update: update
};