import { EntregaDuplicadaError, EntregaNaoEncontradaError } from "./excecoes";
import { Entrega } from "./entrega";
import { EntregaMoto } from "./entrega-moto";
import { EntregaBicicleta } from "./entrega-bicicleta";

export class CentralEntregas {
    private _entregas: Entrega[] = [];

    public consultar(id: number): Entrega | null {
        for (let entrega of this._entregas) {
            if (entrega.id === id) {
                return entrega;
            }
        }

        return null;
    }
        public incluir(entrega: Entrega): void {
    if (this.consultar(entrega.id) !== null) {
        throw new EntregaDuplicadaError("Já existe uma entrega com esse ID.");
    }

    this._entregas.push(entrega);
}
    

    public calcularFaturamento(): number {
        let faturamento = 0;

        for (let entrega of this._entregas) {
            if (entrega.entregue) {
                faturamento += entrega.calcularFrete();
            }
        }

        return faturamento;
    }

    public totalizarFretesExpressos(): number {
        let total = 0;

        for (const entrega of this._entregas) {
            if (entrega instanceof EntregaMoto && entrega.expressa) {
                total += entrega.calcularFrete();
            }
        }

        return total;
    }

    public alterarDescontoBicicletas(novoPercentual: number): void {
        for (const entrega of this._entregas) {
            if (entrega instanceof EntregaBicicleta && !entrega.entregue) {
                entrega.descontoPercentual = novoPercentual;
            }
        }
    }

    public finalizarEntrega(id: number): void {
    const entrega = this.consultar(id);

    if (entrega === null) {
        throw new EntregaNaoEncontradaError("Entrega não encontrada.");
    }

    entrega.finalizar();
}
    
}


