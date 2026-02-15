export interface WordData {
    word: string;
    pronunciation: string;
    definition: string;
    example: string;
    origin?: string;
}

export interface UserSession {
    isLoggedIn: boolean;
    isPremium: boolean;
}