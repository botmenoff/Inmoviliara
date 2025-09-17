import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  { 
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
  },
  {
    toObject: { virtuals: true },
    toJSON: { virtuals: true }
  }
);

// Virtual for populating piso
schema.virtual('piso', {
  ref: 'Piso',
  localField: 'pisoRef',
  foreignField: '_id',
  justOne: true
});

// Virtual for populating user
schema.virtual('user', {
  ref: 'User',
  localField: 'userRef',
  foreignField: '_id',
  justOne: true
});

const PisoFavourites = mongoose.model('PisoFavourites', schema);
module.exports = PisoFavourites;
