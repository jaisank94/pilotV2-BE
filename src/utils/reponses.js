/**
     * handleSuccess
     * (method)
     * @param res Express Response
     * @param message Message to send
     * @param status Http status
     * @param data Data to send
     */
handleSuccess = (res,
    message = 'API Successful',
    status = 200,
    data = null) => {
    return res.status(status).json({
        status,
        message,
        data
    })
}

/**
 * handleError
 * (method)
 * @param res Express Response
 * @param message Message to send
 * @param status Http status
 * @param data Data to send
 */
// handleError = (
//     res,
//     message = 'Bad request',
//     status = 400,
//     data = null
// ) => {
//     return res.status(status).json({
//         status,
//         message,
//         data
//     })
// }

handleDuplicateError = (res, data = null) => {
    return res.status(409).json({
        status: 409,
        message: 'Already Exists',
        data: data.keyPattern
    })
}

/**
 * handleServerError
 * (method)
 * @param res Express Response
 * @param message Message to send
 * @param status Http status
 * @param data Data to send
 */
handleError = (
    res,
    message = 'Internal server error',
    status = 500,
    data = null
) => {
    return res.status(status).json({
        status,
        message,
        data
    })
}

module.exports = { handleError, handleDuplicateError, handleSuccess };