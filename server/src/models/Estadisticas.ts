import mongoose from 'mongoose';

const schema = new mongoose.Schema({ 
    publishedDate: {
        type: Date,
        required: true
    }, 
    views: {
        type: Number,
        required: true
    }, 
    pisoRef: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Piso'
    },
    userRef: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    }
});

// Relationship Piso-E
schema.virtual('piso', {
    ref: 'Piso',
    localField: 'pisoRef',
    foreignField: '_id'
})

// Relationship User-E
schema.virtual('user', {
    ref: 'User',
    localField: 'userRef',
    foreignField: '_id'
})

const Estadisticas = mongoose.model('Estadisticas', schema);
module.exports = Estadisticas;