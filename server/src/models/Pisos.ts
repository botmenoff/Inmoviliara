import mongoose from 'mongoose';
const schema = new mongoose.Schema({ 
    name: {
        type: String,
        required: true
    }, 
    description:{
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    squareMeters: {
        type: Number,
        required: true
    },
    sqareMetersParcel: {
        type: Number,
        required: false
    },
    numberOfRooms: {
        type: Number,
        required: true
    },
    numberOfBathrooms: {
        type: Number,
        required: true
    },
    pisoType: {
        type: String,
        enum: ['casa', 'piso'],
        required: true
    },
    pisoMonatary: {
        type: String,
        enum: ['alquilar', 'comprar'],
        required: true
    },
    userRef: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    hidden: {
        type: Boolean,
        default: false
    },
    groupLocation: {
        type: String,
        enum: ['valles', 'barcelones', 'emporda'],
        required: true
    }
});

// Relationship User-Piso
schema.virtual('estadisticas', {
    ref: 'Estadisticas',
    localField: '_id',
    foreignField: 'pisoRef'
})

// Relationship PisoMedia-Piso
schema.virtual('pisomedias', {
    ref: 'PisoMedia',
    localField: '_id',
    foreignField: 'pisoRef'
})

// Relationship Location-Piso
schema.virtual('locations', {
    ref: 'Location',
    localField: '_id',
    foreignField: 'pisoRef'
})

const Piso = mongoose.model('Piso', schema);
module.exports = Piso;