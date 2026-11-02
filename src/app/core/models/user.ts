export type LoginBody = {
    username: string;
    password: string;
};

export type RegisterBody = LoginBody;

export type AuthRes = {
    accessToken: string;
};
