import userModel from '../models/user.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

interface registerRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

interface loginRequest {
  email: string;
  password: string;
}

export const register = async ({
  firstName,
  lastName,
  email,
  password,
}: registerRequest) => {
  const findUser = await userModel.findOne({ email });

  if (findUser) {
    return { data: { message: 'User already exists' }, statusCode: 400 };
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new userModel({
    firstName,
    lastName,
    email,
    password: hashedPassword,
  });

  await newUser.save();

  return {
    data: generateJwt({
      email,
      firstName,
      lastName,
    }),
    statusCode: 201,
  };
};

export const login = async ({ email, password }: loginRequest) => {
  const findUser = await userModel.findOne({ email });

  if (!findUser) {
    return { data: { message: 'User not found' }, statusCode: 404 };
  }

  const isMatch = await bcrypt.compare(password, findUser.password);

  if (!isMatch) {
    return { data: { message: 'Invalid password' }, statusCode: 400 };
  }

  return {
    data: generateJwt({
      email,
      firstName: findUser.firstName,
      lastName: findUser.lastName,
    }),
    statusCode: 200,
  };
};

const generateJwt = (data: any) => {
  return jwt.sign(data, 'olssfsfldsfdsfdsflsd,fpsdf;.fdsf,;f', {
    expiresIn: '24h',
  });
};
