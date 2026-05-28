export interface User {
  name: {
    first: string;
    last: string;
  };
  email: string;
  phone: string;
  location: {
    city: string;
    state: string;
    country: string;
    street: {
      name: string;
      number: number;
    };
  };
  picture: {
    large: string;
    medium: string;
    thumbnail: string;
  };
}

export interface UserResponse {
  results: User[];
}