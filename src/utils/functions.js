getUserData = (data) => {
    return {
        email: data.body.email,
        password: data.body.password,
        group: data.body.group
    };
}

module.exports = { getUserData };