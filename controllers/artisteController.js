const { where } = require('sequelize');
const artisteModel = require('../models/artiste');
const { Where } = require('sequelize/lib/utils');


// POST: Create an Artiste 
exports.createArtiste = async (req, res)=> {
    try {
        const {name, gender, genre, is_married, country, record_label} = req.body;
        //  CREATE A NEW INSTANCE TO THE MODEL & SAVE TO THE DB AUTOMATICALLY
        const newArtiste = await artisteModel.create({
            name,
            gender,
            genre,
            is_married,
            country,
            record_label
        });
        // SEND A SUCCESS RESPONSE
        res.status(201).json({
            message: 'Created successfully',
            data: newArtiste
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
} 

exports.getAllArtiste = async (req, res) => {
    try {
        // FIND ALL ARTISTES IN DB 
        const allArtistes = await artisteModel.findAll();
        res.status(200).json({
            message: 'All artistes in the database',
            total: allArtistes.length,
            data: allArtistes
        })
    } catch(error) {
        res.status(500).json({
            error: error.message
        })
    }
}

exports.getOneArtiste = async (req, res)=> {
    try {
        const id = req.params.id;
        const Artiste = await artisteModel.findByPk(id);
        if(!Artiste){
            res.status(404).json({
                message: `Artiste with ID: ${id} not found`
            })
        }
        res.status(200).json({
            message: 'Artiste Found',
            data: Artiste
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.updateArtiste = async (req, res)=> {
    try{
        const {name, genre, record_label, country, is_married} = req.body;
        const id = req.params.id;
        const [updated] = await artisteModel.update({name, genre, record_label, country, is_married}, {where: {id}});
        if(updated){
            const updatedArtiste = await artisteModel.findByPk(id);
            res.status(200).json({
            message: "Updated successfully",
            data: updatedArtiste
        })
        }
    } catch (error) {
         res.status(500).json({
            message: error.message
    })
    }
}

exports.deleteArtiste = async (req, res)=> {
    try{
        const id = req.params.id;
        const Delete = await artisteModel.destroy({where: {id}});
        if(!Delete){
            res.status(404).json({
                message: `Artiste with ID: ${id} not found`
            })
        }
        res.status(200).json({
            message: `Deleted successfully`,
            data: Delete
        })
    } catch (error){
         res.status(500).json({
            message: error.message
    })  
    }
}