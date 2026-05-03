const createAccount = require('./user');

beforeEach(() => {
    // setup
});

afterEach(() => {
    // teardown
});

test("Empty username", () => {
    expect(createAccount("", "test@gmail.com", "123456", "123456")).toBe(false);
});

test("Short username", () => {
    expect(createAccount("ab", "test@gmail.com", "123456", "123456")).toBe(false);
});

test("Valid username", () => {
    expect(createAccount("helin", "test@gmail.com", "123456", "123456")).toBe(true);
});

test("Long username", () => {
    expect(createAccount("thisisaveryverylongusername", "test@gmail.com", "123456", "123456")).toBe(false);
});

test("Empty email", () => {
    expect(createAccount("helin", "", "123456", "123456")).toBe(false);
});

test("Invalid email", () => {
    expect(createAccount("helin", "abc", "123456", "123456")).toBe(false);
});

test("Valid email", () => {
    expect(createAccount("helin", "test@gmail.com", "123456", "123456")).toBe(true);
});

test("Email without dot", () => {
    expect(createAccount("helin", "test@gmail", "123456", "123456")).toBe(false);
});

test("Short password", () => {
    expect(createAccount("helin", "test@gmail.com", "12345", "12345")).toBe(false);
});

test("Valid password", () => {
    expect(createAccount("helin", "test@gmail.com", "123456", "123456")).toBe(true);
});

test("Password mismatch", () => {
    expect(createAccount("helin", "test@gmail.com", "123456", "654321")).toBe(false);
});

test("All valid", () => {
    expect(createAccount("helin", "test@gmail.com", "abc123", "abc123")).toBe(true);
});

test("Null username", () => {
    expect(createAccount(null, "test@gmail.com", "123456", "123456")).toBe(false);
});

test("Null email", () => {
    expect(createAccount("helin", null, "123456", "123456")).toBe(false);
});

test("Null password", () => {
    expect(createAccount("helin", "test@gmail.com", null, null)).toBe(false);
});
