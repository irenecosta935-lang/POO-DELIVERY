   import ValorInvalidoError from "./excecoes";
   
   export class Entrega {
    private _id: number;
    private _destinatario: string;
    private _distanciaKm: number;
    private _pesoKg: number;
    private _entregue: boolean;
        constructor(id: number, destinatario: string, distanciakm: number, pesokg: number,){
            if (distanciakm <= 0 || pesokg <= 0) {
                throw new ValorInvalidoError("Valores inválidos para a entrega");
            }
          this._id = id;
          this._destinatario = destinatario;
          this._distanciaKm = distanciakm;
          this._pesoKg = pesokg;
          this._entregue = false;

      }
            get id () {
                return this._id;
            }
            get destinatario () {
                return this._destinatario;
            }
            get distanciaKm () {
                return this._distanciaKm;
            }
            get pesoKg () {
                return this._pesoKg;
            }
            get entregue () {
                return this._entregue;
            }
        
            set destinatario (valor: string) {
                if (valor !== ""){
                    this._destinatario = valor
                }

            }
                calcularFrete() {
                    return this._distanciaKm * 1.5 + this._pesoKg * 0.5 + 5
                }

                public finalizar(): void {
                    this._entregue = true;

                }

                public alterarDistancia(novaDistancia: number): void {
                    if (novaDistancia <= 0) {
                        throw new ValorInvalidoError("Distância inválida");
                    }
                    if (this._entregue == false) {
                        this._distanciaKm = novaDistancia
                    
                    }
                }
        }
        

            



















