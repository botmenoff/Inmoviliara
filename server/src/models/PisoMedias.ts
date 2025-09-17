import mongoose from 'mongoose';

const schema = new mongoose.Schema({
    url : {
        type: String,
        required: true
    },
    mediaType: {
        type: String,
        enum: ['photo', 'video'],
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
    }
});

const PisoMedia = mongoose.model('PisoMedia', schema);
module.exports = PisoMedia;