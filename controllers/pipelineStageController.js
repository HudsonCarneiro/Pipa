const Category = require('../models/Category');

exports.getAllCategories = async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({
            error: 'Erro ao listar categorias'
        })
    }
}

exports.getCategoryById = async (req, res) => {
    try {
        const cat = await Category.findByPk(req.params.id);
        if(cat){
            res.status(201).json(cat)
        } else {
            res.status(404).json({error: 'Categoria não encontrada'});
        }
    } catch (error) {
        res.status(500).json({error : 'Error ao buscar categoria'});
    }
}

exports.createCategory = async (req, res) => {
    console.log(req.body)
    try {
        const cat = await Category.create(req.body);
        res.status(201).json(cat);
    } catch (error) {
        res.status(500).json({error: 'Error ao criar categoria'})
    }
}

exports.updateCategory = async (req, res) => {
    try {
        const cat = await Category.findByPk(req.params.id);
        if(cat){
            await cat.update(req.body);
            res.json(cat);
        } else {
            res.status(404).json({error: 'Categoria não encontrada'})
        }
    } catch (error) {
        res.status(500).json({error: 'Error a atualizar o categoria'});
    }
}


exports.deleteCategory = async (req, res) => {
    try {
      const cat = await Category.findByPk(req.params.id);
      if(cat){
          await cat.destroy({
              where: {
                  id: req.params.id
              }
          })
          res.status(204).send();
      } else {
          res.status(404).json({error: 'Categoria não encontrada'})
      }
    } catch (error) {
        res.status(500).json({error: 'Erro ao deletar categoria'});
    }
}