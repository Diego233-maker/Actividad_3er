const db = require('../config/db');


exports.createTask = (req, res) => {
    const { titulo } = req.body;
    // req.user viene del auth.middleware.js
    const user_id = req.user.id; 

    if (!titulo) {
        return res.status(400).json({ message: 'El título de la tarea es obligatorio' });
    }

    const sql = 'INSERT INTO task (titulo, user_id) VALUES (?, ?)';
    db.query(sql, [titulo, user_id], (error, result) => {
        if (error) return res.status(500).json({ message: 'Error al crear la tarea' });
        res.status(201).json({ message: 'Tarea creada con éxito' });
    });
};

exports.getTasks = (req, res) => {
    const user_id = req.user.id;

    const sql = 'SELECT * FROM task WHERE user_id = ?';
    db.query(sql, [user_id], (error, results) => {
        if (error) return res.status(500).json({ message: 'Error al obtener las tareas' });
        res.status(200).json(results); // Devolvemos el arreglo de tareas
    });
};