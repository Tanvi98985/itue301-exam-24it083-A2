require('dotenv').config();
const mongoose = require('mongoose');

(async () => {
    const uri = process.env.MONGO_URI;
    console.log('URI (masked):', uri ? uri.replace(/\/\/.*@/, '//***@') : 'MISSING');

    await mongoose.connect(uri);
    const db = mongoose.connection.db;

    console.log('Connected host:', mongoose.connection.host);
    console.log('Database name :', mongoose.connection.name);

    const cols = await db.listCollections().toArray();
    for (const c of cols) {
        console.log('Collection:', c.name, '->', await db.collection(c.name).countDocuments(), 'docs');
    }

    const dbs = await db.admin().listDatabases();
    console.log('All databases on this server:', dbs.databases.map((d) => d.name));
    process.exit(0);
})().catch((e) => {
    console.error('ERROR:', e.message);
    process.exit(1);
});