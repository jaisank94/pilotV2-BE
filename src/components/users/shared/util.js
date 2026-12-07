const AWS = require('aws-sdk');

const { awsKeys } = require('../../../config/environment');

const s3 = new AWS.S3({
    accessKeyId: awsKeys.id,
    secretAccessKey: awsKeys.secret_key
});


uploadFile = async (bucket, file) => {
    const fileName = file.originalname;
    const bucketPath = awsKeys.bucket_name + bucket;
    let url = {
        name: fileName,
        url: ''
    }

    const params = {
        Bucket: bucketPath,
        Key: fileName,
        Body: file.buffer,
        ACL: 'public-read'
    }
    console.log(params);

    s3.upload(params).promise((error, data) => {
        if (error) {
            console.log(error);
        }
        console.log(data);
    });

    return {
        name: fileName,
        url
    };
}

module.exports = { uploadFile };