import mongoose from 'mongoose';

const schema = new mongoose.Schema({ 
    userName: {
        type: String,
        required: true
    }, 
    email: {
        type: String,
        required: true
    }, 
    password: {
        type: String,
        required: true
    }, 
    isAdmin: {
        type: Boolean,
        default: false,
        required: true
    },
    isVerified: {
        type: Boolean,
        default: true,
        required: true
    },
    profilePicture: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    }
});

// Relacion Usuario-Piso
schema.virtual('pisos', {
    ref: 'Piso',
    localField: '_id',
    foreignField: 'userRef'
})

const User = mongoose.model('User', schema);
module.exports = User;