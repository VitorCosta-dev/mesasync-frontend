import 'dotenv/config';

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  throw new Error('JWT_SECRET precisa ser definido no arquivo backend/.env.');
}

export default jwtSecret;
