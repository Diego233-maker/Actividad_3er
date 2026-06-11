const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    const { correo, pasword } = req.body;

    // Validación de campos
    if (!correo || !pasword) {
        return res.status(400).json({ message: 'Debe capturar correo y contraseña' });
    }

    
    const sqlSearch = 'SELECT * FROM users WHERE correo = ?';
    db.query(sqlSearch, [correo], async (error, results) => {
        if (error) return res.status(500).json({ message: 'Error del servidor' });
        if (results.length > 0) return res.status(409).json({ message: 'El correo ya existe' });

        // Encripta la contraseña
        const hashedpasword = await bcrypt.hash(pasword, 10);
        
        // Inserta el usuario
        const sqlInsert = 'INSERT INTO users (correo, pasword) VALUES (?, ?)';
        db.query(sqlInsert, [correo, hashedpasword], (error, result) => {
            if (error) {
                console.error('Error de mysql: ', error);
                return res.status(500).json({ message: 'Error al registrar' });
            }
            res.status(201).json({ message: 'Usuario registrado correctamente' });
        });
    });
};

exports.login = (req, res) => {
    const { correo, pasword } = req.body;

    if (!correo || !pasword) {
        return res.status(400).json({ message: 'Debe capturar correo y contraseña' });
    }

    const sql = 'SELECT * FROM users WHERE correo = ?';
    db.query(sql, [correo], async (error, results) => {
        if (error) return res.status(500).json({ message: 'Error del servidor' });
        if (results.length === 0) return res.status(404).json({ message: 'El usuario no existe' });

        const user = results[0];
        
        // Compara contraseñas
        const coincide = await bcrypt.compare(pasword, user.pasword);
        if (!coincide) return res.status(401).json({ message: 'Contraseña incorrecta' });

        // Genera el token JWT
        const token = jwt.sign(
            { id: user.id, correo: user.correo }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }
        );

        res.status(200).json({
            message: `Bienvenido ${user.correo}`,
            token: token
        });
    });
};