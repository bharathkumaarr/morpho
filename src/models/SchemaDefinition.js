const mongoose = require('mongoose')

const SchemaDefinitionSchema = new mongooseSchema({
    name: {
        type:String, 
        required: true, 
        unique: true
    },
    schema: {
        type: Object,
        required: true,
    },
    permissions: {
        type: Object,
        default: {
            create: ['admin'], 
            read: ['admin'],
            update: ['admin'],
            delete: ['admin'], 
        } },
        meta: {
            type: Object,
            default: {}
        },

    }, {
        timestamps: true
    });


module.exports = mongoose.model('SchemaDefinition', SchemaDefinitionSchema)