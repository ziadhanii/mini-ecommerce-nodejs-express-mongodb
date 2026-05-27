import 'dotenv/config';

export const PORT = process.env.PORT || '3000';
export const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';
export const JWT_SECRET =
  process.env.JWT_SECRET || 'oK9KVC4XRXFkcRLHFr1nwwT88akws49i';
