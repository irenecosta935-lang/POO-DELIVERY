import { Entrega } from "./entrega";
export class EntregaMoto extends Entrega {
    private _expressa: boolean;

    constructor(id: number, destinatario: string, distanciakm: number, pesokg: number, expressa: boolean) {
        super(id, destinatario, distanciakm, pesokg);
        this._expressa = expressa;
    }

    get expressa() {
        return this._expressa;
    }
   calcularFrete() {
    const freteBasico = super.calcularFrete();

    let total = freteBasico + 3;

    if (this._expressa) {
        total += 7;
    }

    return total;
}
    }

const entregaMoto = new EntregaMoto(1, "João", 10, 5, true);
