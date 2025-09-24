"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Random = void 0;
class Random {
    constructor() {
        this.description = {
            displayName: 'Random',
            name: 'random',
            icon: 'file:Random.svg',
            group: ['transform'],
            version: 1,
            description: 'Retorna um número aleatório',
            defaults: {
                name: 'Random',
            },
            inputs: ['main'],
            outputs: ['main'],
            properties: [
                {
                    displayName: 'Mínimo',
                    name: 'min',
                    type: 'number',
                    default: 1,
                    description: 'Valor mínimo',
                },
                {
                    displayName: 'Máximo',
                    name: 'max',
                    type: 'number',
                    default: 100,
                    description: 'Valor máximo',
                },
            ],
        };
    }
}
exports.Random = Random;
