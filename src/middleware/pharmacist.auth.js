const Pharmacist = require('../components/users/pharmacist/pharmacist.model');
const { handleError } = require('../utils/reponses');

const pharmacistAuth = async (req, res, next) => {
    try {

        const user = await Pharmacist.findById(req.params.pharmacist_id);

        if (!user.group == 3 && !user.group == 5)
            throw {
                status: 401,
                message: 'You are not Authorised'
            }

        next();

    } catch (error) {
        handleError(res, error.message, error.status)
    }
}

module.exports = pharmacistAuth;