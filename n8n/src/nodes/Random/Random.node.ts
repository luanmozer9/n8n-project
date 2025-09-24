import { INodeType, INodeTypeDescription } from 'n8n-workflow';

export class Random implements INodeType {
	description: INodeTypeDescription = {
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