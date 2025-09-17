import mongoose from 'mongoose';

const schema = new mongoose.Schema({
    country_code: {
        type: String,
        required: true
    },
    housenumber: {
        type: String,
        required: false
    },
    street: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true
    },
    postcode: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    district: {
        type: String,
        required: false
    },
    city: {
        type: String,
        required: true
    },
    county: {
        type: String,
        required: true
    },
    lon: {
        type: Number,
        required: true
    },
    lat: {
        type: Number,
        required: true
    },
    result_type: {
        type: String,
        required: true
    },
    formatted: {
        type: String,
        required: true
    },
    locationAproximation: {
        type: [[Number]],
        required: true
    },
    pisoRef: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Piso'
    }
});

// Relationship Piso-Location
schema.virtual('pisos', {
    ref: 'Piso',
    localField: '_id',
    foreignField: 'pisoRef'
})


const Location = mongoose.model('Location', schema);
module.exports = Location;