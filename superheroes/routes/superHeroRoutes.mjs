import express from 'express';
import { obtenerSuperheroePorIdController, obtenerTodosLosSuperheroesController,
    obtenerSuperheroesMayoresDe30Controller, buscarSuperheroesPorAtributoController, 
    crearSuperheroeController, actualizarSuperheroeController, eliminarSuperheroeController,
    eliminarSuperheroePorNombreController } from '../controllers/superheroesController.mjs';

const router = express.Router();

router.get('/heroes', obtenerTodosLosSuperheroesController);
router.get('/heroes/:id', obtenerSuperheroePorIdController);
router.get('/heroes/mayor/mayores30', obtenerSuperheroesMayoresDe30Controller);
router.get('/heroes/buscar/:atributo/:valor', buscarSuperheroesPorAtributoController);

router.post('/crearHeroes', crearSuperheroeController);

router.put('/actualizarHeroes/:id', actualizarSuperheroeController);

router.delete('/eliminarHeroes/:id', eliminarSuperheroeController);
router.delete("/eliminarHeroesPorNombre/:nombre", eliminarSuperheroePorNombreController);

export default router;