import mongoose from 'mongoose';
const schema = new mongoose.Schema({ 
    wifi: {
        type: Boolean,
        default: false,
        required: true
    },
    tv: {
        type: Boolean,
        default: false,
        required: true
    },
    cocina: {
        type: Boolean,
        default: false,
        required: true
    },
    galeria: {
        type: Boolean,
        default: false,
        required: true
    },
    garaje: {
        type: Boolean,
        default: false,
        required: true
    },
    piscina: {
        type: Boolean,
        default: false,
        required: true
    },
    aireAcondicionado : {
        type: Boolean,
        default: false,
        required: true
    },
    calefaccion: {
        type: Boolean,
        default: false,
        required: true
    },
    terraza: {
        type: Boolean,
        default: false,
        required: true
    },
    balcon: {
        type: Boolean,
        default: false,
        required: true
    },
    jardin: {
        type: Boolean,
        default: false,
        required: true
    },
    terreno: {
        type: Boolean,
        default: false,
        required: true
    },
    pisoRef: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Piso'
    }
});

// Relationship PisoServices-Piso
schema.virtual('piso', {
    ref: 'Piso',
    localField: 'pisoRef',
    foreignField: '_id'
})

const PisoServices = mongoose.model('PisoServices', schema);
module.exports = PisoServices;