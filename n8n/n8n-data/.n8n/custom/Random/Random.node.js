const { IExecuteFunctions } = require('n8n-core');
const { INodeExecutionData, INodeType, INodeTypeDescription } = require('n8n-workflow');

class Random {
    constructor() {
        this.description = {
            displayName: 'Random Number',
            name: 'random',
            group: ['transform'],
            version: 1,
            description: 'Gera um número aleatório entre um mínimo e um máximo',
            defaults: { name: 'Random Number' },
            inputs: ['main'],
            outputs: ['main'],
            properties: [
                {
                    displayName: 'Mínimo',
                    name: 'min',
                    type: 'number',
                    default: 0,
                    description: 'Valor mínimo do número aleatório',
                },
                {
                    displayName: 'Máximo',
                    name: 'max',
                    type: 'number',
                    default: 100,
                    description: 'Valor máximo do número aleatório',
                },
            ],
        };
    }

    async execute() {
        const items = this.getInputData();
        const returnData = [];

        for (let i = 0; i < items.length; i++) {
            const min = this.getNodeParameter('min', i);
            const max = this.getNodeParameter('max', i);
            const random = Math.floor(Math.random() * (max - min + 1)) + min;
            returnData.push({ json: { randomNumber: random } });
        }

        return [returnData];
    }
}

module.exports = { Random };
