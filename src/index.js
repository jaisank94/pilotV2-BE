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
const userAuth = require('./middleware/user.auth');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Public: login, password reset, contact. Every other route below needs a valid JWT.
app.use('/user', authRouter);
app.use('/admin', userAuth, adminRouter);
app.use('/patient', userAuth, patientRouter);
app.use('/practitioner', userAuth, practitionerRouter);
app.use('/pharmatech', userAuth, pharmatechRouter);
app.use('/pharmacist', userAuth, pharmacistRouter);
app.use('/physician', userAuth, physicianRouter);
app.use('/clinic', userAuth, clinicRouter);
app.use('/report', userAuth, reportRouter);
// Seeding loads the reference data; it is off unless ALLOW_SEED=true.
if (process.env.ALLOW_SEED === 'true') app.use('/seed', seedRouter);
app.use('/data', dataRouter);

app.listen(port, () => console.log(`PilotV2 server is up at port ${port}`))