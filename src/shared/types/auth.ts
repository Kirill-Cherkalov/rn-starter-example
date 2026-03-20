export namespace AuthData {
    export type AuthorizedData = {
        userId: string;
        token: string;
    };

    export type AuthState =
        | { status: 'pending'; token: null; userId: null }
        | { status: 'authorized'; token: string; userId: string }
        | { status: 'non-authorized'; token: null; userId: null };
}

// export type AuthStatus = "pending" | "authorized" | "non-authorized";

export type SignInCredentials = {
    email: string;
    password: string;
};
