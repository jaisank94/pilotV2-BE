const mongoose = require('mongoose');
const { mongoUri } = require('../config/environment');

mongoose.connect(mongoUri, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useFindAndModify: false,
    useUnifiedTopology: true,
    autoIndex: true
});
