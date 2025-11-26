import { ExtendedError } from 'socket.io/dist/namespace';

const customError: ExtendedError = {
  name: 'CustomError',
  message: 'This is a custom error message',
};
