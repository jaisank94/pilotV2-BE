const express = require('express');
const cors = require('cors');
require('./db/mongoose');

const { authRouter } = require('./components/auth');
const { patientRouter } = require('./components/users/patients');
const { pharmacistRouter } = require('./components/users/pharmacist');
const { pharmatechRouter } = require('./components/users/pharmacy techs');
const { physicianRouter } = require('./components/users/physicians');
const { clinicRouter } = require('./components/users/clinics');
const { reportRouter } = require('./components/reports');
const { adminRouter } = require('./components/users/admins');
const { seedRouter } = require('./components/data/seed.controller');
const { dataRouter } = require('./components/data/data.controller');
const { practitionerRouter } = require('./components/users/practitioners');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/user', authRouter);
app.use('/admin', adminRouter);
app.use('/patient', patientRouter);
app.use('/practitioner', practitionerRouter);
app.use('/pharmatech', pharmatechRouter);
app.use('/pharmacist', pharmacistRouter);
app.use('/physician', physicianRouter);
app.use('/clinic', clinicRouter);
app.use('/report', reportRouter);
app.use('/seed', seedRouter);
app.use('/data', dataRouter);

app.listen(port, () => console.log(`PilotV2 server is up at port ${port}`))