export type LoginBody = {
    username: string;
    password: string;
};

export type RegisterBody = LoginBody;

export type UsernameExistsRes = {
    exists: boolean;
};

export type AuthRes = {
    accessToken: string;
};

export type AccessTokenPayload = {
    id: string;
    username: string;
    role: string;
};
