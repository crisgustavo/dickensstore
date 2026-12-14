import * as Yup from './yup';
import Coletanea from '../models/coletanea';
import Cliente from '../models/cliente';

const SCHEMA = Yup.object({
  nome: Yup.string().required('Campo obrigatório.'),
  descricao: Yup.string(),
});

class ControllerColetanea {
  async store(req, res) {
    try {
      SCHEMA.validateSync(req.body, { aborEarly: false });
    } catch (e) {
      return res.status(400).json({ error: e.errors, mesage: e.message });
    }

    const { admin: isAdmin } = await Cliente.findByPk(req.userId);

    if (!isAdmin) return res.status(401).json();

    const { nome } = req.body;
    const data = req.body;

    const exists = await Coletanea.findOne({
      where: { nome },
    });

    if (exists)
      return res.status(400).json({ message: 'Coletânea já existe.' });

    const coletanea = await Coletanea.create({
      data,
    });

    return res.status(201).json(coletanea);
  }

  async index(req, res) {
    const coletaneas = Coletanea.findAll();

    return res.json(coletaneas);
  }

  async update(req, res) {
    try {
      SCHEMA.validateSync(req.body, { abortEarly: false });
    } catch (e) {
      return res.status(400).json({ error: e.errors, message: e.message });
    }

    const { admin: isAdmin } = await Cliente.findByPk(req.userId);

    if (!isAdmin) return res.json(400).json();

    const { id } = req.params;

    const exists = await Coletanea.findByPk(id);

    if (!exists)
      return res.status(400).json({ error: 'Coletânea não encontrada.' });

    const { nome } = req.body;
    const data = req.body;

    if (nome) {
      const nameExists = await Coletanea.findOne({
        where: {
          nome,
        },
      });

      if (nameExists)
        return res.status(400).json({ error: 'Coletânea já cadastrada.' });
    }

    await Coletanea.update(data, { where: { id } });

    return res
      .status(201)
      .json({ message: 'Coletânea atualizada com sucesso.' });
  }

  async delete(req, res) {
    try {
      SCHEMA.validateSync(req.body, { abortEarly: false });
    } catch (e) {
      return res.status(400).json({ error: e.errors, message: e.message });
    }

    const { admin: isAdmin } = await Cliente.findByPk(req.userId);

    if (!isAdmin) return res.json(400).json();

    const { id } = req.params;

    const exists = await Coletanea.findByPk(id);

    if (!exists)
      return res.status(400).json({ error: 'Coletânea não encontrada.' });

    await Coletanea.delete({ where: data });

    return res.status(200).json({ message: 'Coletânea excluída com sucesso.' });
  }
}
