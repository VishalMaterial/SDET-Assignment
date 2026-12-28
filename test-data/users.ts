export function getValidUser() {
  const email = process.env.TEST_USER_EMAIL;
  const password = process.env.TEST_USER_PASSWORD;

  if (!email || !password) {
    throw new Error(
      "Please configure TEST_USER_EMAIL and TEST_USER_PASSWORD in .env"
    );
  }

  return { email, password };
}