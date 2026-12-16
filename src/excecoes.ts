export class ValorInvalidoError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "ValorInvalidoError";
    }
}