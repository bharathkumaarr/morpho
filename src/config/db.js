// name(product), schema, permissions rbac, createdAt, updatedAt


const mongoose = require('mongoose')


async function connectDB(uri) {
    mongoose.set('strictQuery', false);
    await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    });
    console.log('mongodb connected')
}

module.exports = connectDB;


