export type LatestResponse = {
    base: string;
    date: string;
    rates:Record<string, number>
};
export type CurrenciesResponse = Record<string, string>;

export type RateRow = {
    code: string;
    name: string;
    rate: number;
    base: string;
}