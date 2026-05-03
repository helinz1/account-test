function createAccount(username, email, password, confirmPassword) {

    if (!username || username.length < 3 || username.length > 20) {
        return false;
    }

    if (!email || !email.includes("@") || !email.includes(".")) {
        return false;
    }

    if (!password || password.length < 6) {
        return false;
    }

    if (password !== confirmPassword) {
        return false;
    }

    return true;
}

module.exports = createAccount;
