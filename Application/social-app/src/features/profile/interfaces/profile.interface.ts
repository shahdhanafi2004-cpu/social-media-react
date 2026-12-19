export interface User {
  _id: string;
  name: string;
  email: string;
  photo: string;
  cover: string;
}

export interface ProfileRes {
  message: string;
  data: {
    user: User;
  };
}