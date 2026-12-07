// All secrets come from environment variables. Copy .env.example to .env for local runs.
const required = (name) => {
    const value = process.env[name];
    if (!value) throw new Error(`Missing required environment variable: ${name}`);
    return value;
};

const jwtValues = {
    saltRounds: 10,
    jwtSecretKey: required('JWT_SECRET'),
};

const sendgridKey = process.env.SENDGRID_API_KEY;

const group = ['-', 'patient', 'pharmacy tech', 'pharmacist', 'physician', 'clinic', 'practitioner', 'super admin'];

const awsKeys = {
    id: required('AWS_ACCESS_KEY_ID'),
    secret_key: required('AWS_SECRET_ACCESS_KEY'),
    bucket_name: required('AWS_S3_BUCKET'),
};

const mongoUri = required('MONGODB_URI');

module.exports = { jwtValues, sendgridKey, group, awsKeys, mongoUri };
