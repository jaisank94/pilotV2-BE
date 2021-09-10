const jwtValues = {
    saltRounds: 10,
    jwtSecretKey: '***REMOVED***',
};

const sendgridKey = '***REMOVED***';

const group = ['-', 'patient', 'pharmacy tech', 'pharmacist', 'physician', 'clinic', 'practitioner', 'super admin'];

const awsKeys = {
    id: '***REMOVED***',
    secret_key: '***REMOVED***',
    bucket_name: 'pilot-uploads'
};

module.exports = { jwtValues, sendgridKey, group, awsKeys };