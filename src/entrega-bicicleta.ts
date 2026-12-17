import { Entrega } from "./entrega";
export class EntregaBicicleta extends Entrega {
    private _descontoPercentual: number;

    constructor(id: number, destinatario: string, distanciakm: number, pesokg: number, descontoPercentual: number) {
        super(id, destinatario, distanciakm, pesokg);
        this._descontoPercentual = descontoPercentual;
    }
    get descontoPercentual() {
        return this._descontoPercentual;
    }
    set descontoPercentual(valor: number) {
        if (valor >= 0 && valor <= 100) {
        this._descontoPercentual = valor;
        }
    }       
   calcularFrete() {
    const freteBasico = super.calcularFrete();

    const desconto = freteBasico * this._descontoPercentual / 100;

    return freteBasico - desconto;
}
}
