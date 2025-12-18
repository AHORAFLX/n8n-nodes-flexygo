import {
	IExecuteFunctions,
	IDataObject,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	IHttpRequestMethods,
} from 'n8n-workflow';

export class Flexygo implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Flexygo',
		name: 'flexygo',
		icon: 'file:flexygo.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with Flexygo Web API',
		defaults: {
			name: 'Flexygo',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'flexgygoApi',
				required: true,
			},
		],
		properties: [
			// Resource
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Context',
						value: 'context',
						description: 'Get context vars of current user',
					},
					{
						name: 'List',
						value: 'list',
						description: 'Get object data as list',
					},
					{
						name: 'Object',
						value: 'object',
						description: 'CRUD operations on objects',
					},
					{
						name: 'Process',
						value: 'process',
						description: 'Execute Flexygo processes',
					},
					{
						name: 'Schema',
						value: 'schema',
						description: 'Get data schema from entities',
					},
				],
				default: 'object',
			},

			// ==================== LIST ====================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['list'],
					},
				},
				options: [
					{
						name: 'Get List',
						value: 'getList',
						description: 'Get object data as list',
						action: 'Get list data',
					},
					{
						name: 'Get List by View',
						value: 'getListByView',
						description: 'Get data using Flexygo view',
						action: 'Get list data by view',
					},
				],
				default: 'getList',
			},
			{
				displayName: 'Object Name',
				name: 'objectName',
				type: 'string',
				required: true,
				default: '',
				displayOptions: {
					show: {
						resource: ['list'],
					},
				},
				description: 'Entity object name to get data',
			},
			{
				displayName: 'View Name',
				name: 'viewName',
				type: 'string',
				required: true,
				default: '',
				displayOptions: {
					show: {
						resource: ['list'],
						operation: ['getListByView'],
					},
				},
				description: 'Flexygo view name to get data',
			},
			{
				displayName: 'Options',
				name: 'listOptions',
				type: 'collection',
				placeholder: 'Add Option',
				default: {},
				displayOptions: {
					show: {
						resource: ['list'],
					},
				},
				options: [
					{
						displayName: 'Filter',
						name: 'filter',
						type: 'string',
						default: '',
						description: 'WHERE sentence to filter the list',
					},
					{
						displayName: 'Order By',
						name: 'orderBy',
						type: 'string',
						default: '',
						description: 'ORDER BY sentence to get rows sorted',
					},
					{
						displayName: 'Page',
						name: 'page',
						type: 'number',
						default: 0,
						description: 'Page position (0-based)',
					},
					{
						displayName: 'Page Size',
						name: 'pageSize',
						type: 'number',
						default: 5000,
						description: 'Number of rows per page',
					},
				],
			},

			// ==================== OBJECT ====================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['object'],
					},
				},
				options: [
					{
						name: 'Create',
						value: 'create',
						description: 'Create a new object',
						action: 'Create an object',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete an object',
						action: 'Delete an object',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get an object',
						action: 'Get an object',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update an object',
						action: 'Update an object',
					},
				],
				default: 'get',
			},
			{
				displayName: 'Object Name',
				name: 'objectName',
				type: 'string',
				required: true,
				default: '',
				displayOptions: {
					show: {
						resource: ['object'],
					},
				},
				description: 'Entity object name',
			},
			{
				displayName: 'Identify By',
				name: 'identifyBy',
				type: 'options',
				options: [
					{
						name: 'ID',
						value: 'id',
					},
					{
						name: 'Filter',
						value: 'filter',
					},
				],
				default: 'id',
				displayOptions: {
					show: {
						resource: ['object'],
						operation: ['get', 'update', 'delete'],
					},
				},
				description: 'How to identify the object',
			},
			{
				displayName: 'Object ID',
				name: 'objectId',
				type: 'string',
				required: true,
				default: '',
				displayOptions: {
					show: {
						resource: ['object'],
						operation: ['get', 'update', 'delete'],
						identifyBy: ['id'],
					},
				},
				description: 'The ID of the object',
			},
			{
				displayName: 'Filter',
				name: 'filter',
				type: 'string',
				required: true,
				default: '',
				displayOptions: {
					show: {
						resource: ['object'],
						operation: ['get', 'update', 'delete'],
						identifyBy: ['filter'],
					},
				},
				description: 'WHERE sentence to filter the object',
			},
			{
				displayName: 'Fields',
				name: 'fields',
				type: 'fixedCollection',
				typeOptions: {
					multipleValues: true,
				},
				default: {},
				displayOptions: {
					show: {
						resource: ['object'],
						operation: ['create', 'update'],
					},
				},
				options: [
					{
						name: 'field',
						displayName: 'Field',
						values: [
							{
								displayName: 'Field Name',
								name: 'name',
								type: 'string',
								default: '',
								description: 'Name of the field',
							},
							{
								displayName: 'Field Value',
								name: 'value',
								type: 'string',
								default: '',
								description: 'Value of the field',
							},
						],
					},
				],
				description: 'Fields to set on the object',
			},

			// ==================== SCHEMA ====================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['schema'],
					},
				},
				options: [
					{
						name: 'Get Schema',
						value: 'getSchema',
						description: 'Get data schema from entity',
						action: 'Get schema from entity',
					},
					{
						name: 'Get Schema by View',
						value: 'getSchemaByView',
						description: 'Get data schema from view',
						action: 'Get schema from view',
					},
				],
				default: 'getSchema',
			},
			{
				displayName: 'Object Name',
				name: 'objectName',
				type: 'string',
				required: true,
				default: '',
				displayOptions: {
					show: {
						resource: ['schema'],
					},
				},
				description: 'Entity object name to get schema',
			},
			{
				displayName: 'View Name',
				name: 'viewName',
				type: 'string',
				required: true,
				default: '',
				displayOptions: {
					show: {
						resource: ['schema'],
						operation: ['getSchemaByView'],
					},
				},
				description: 'Flexygo view name to get schema',
			},

			// ==================== PROCESS ====================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['process'],
					},
				},
				options: [
					{
						name: 'Execute',
						value: 'execute',
						description: 'Execute a Flexygo process',
						action: 'Execute a process',
					},
					{
						name: 'Execute With Object',
						value: 'executeWithObject',
						description: 'Execute a process with an object context',
						action: 'Execute process with object',
					},
				],
				default: 'execute',
			},
			{
				displayName: 'Process Name',
				name: 'processName',
				type: 'string',
				required: true,
				default: '',
				displayOptions: {
					show: {
						resource: ['process'],
					},
				},
				description: 'Process name in Flexygo processes repository',
			},
			{
				displayName: 'Object Name',
				name: 'objectName',
				type: 'string',
				required: true,
				default: '',
				displayOptions: {
					show: {
						resource: ['process'],
						operation: ['executeWithObject'],
					},
				},
				description: 'Entity object name for context',
			},
			{
				displayName: 'Identify By',
				name: 'processIdentifyBy',
				type: 'options',
				options: [
					{
						name: 'ID',
						value: 'id',
					},
					{
						name: 'Filter',
						value: 'filter',
					},
				],
				default: 'id',
				displayOptions: {
					show: {
						resource: ['process'],
						operation: ['executeWithObject'],
					},
				},
				description: 'How to identify the object',
			},
			{
				displayName: 'Object ID',
				name: 'processObjectId',
				type: 'string',
				required: true,
				default: '',
				displayOptions: {
					show: {
						resource: ['process'],
						operation: ['executeWithObject'],
						processIdentifyBy: ['id'],
					},
				},
				description: 'The ID of the object',
			},
			{
				displayName: 'Filter',
				name: 'processFilter',
				type: 'string',
				required: true,
				default: '',
				displayOptions: {
					show: {
						resource: ['process'],
						operation: ['executeWithObject'],
						processIdentifyBy: ['filter'],
					},
				},
				description: 'WHERE sentence to filter the object',
			},
			{
				displayName: 'Parameters',
				name: 'processParams',
				type: 'fixedCollection',
				typeOptions: {
					multipleValues: true,
				},
				default: {},
				displayOptions: {
					show: {
						resource: ['process'],
					},
				},
				options: [
					{
						name: 'param',
						displayName: 'Parameter',
						values: [
							{
								displayName: 'Parameter Name',
								name: 'name',
								type: 'string',
								default: '',
								description: 'Name of the parameter',
							},
							{
								displayName: 'Parameter Value',
								name: 'value',
								type: 'string',
								default: '',
								description: 'Value of the parameter',
							},
						],
					},
				],
				description: 'Parameters to pass to the process',
			},

			// ==================== CONTEXT ====================
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['context'],
					},
				},
				options: [
					{
						name: 'Get Context',
						value: 'getContext',
						description: 'Get context vars of current user',
						action: 'Get user context',
					},
				],
				default: 'getContext',
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];
		const credentials = await this.getCredentials('flexgygoApi');
		const baseUrl = `${credentials.baseUrl}/webapi`;

		for (let i = 0; i < items.length; i++) {
			try {
				const resource = this.getNodeParameter('resource', i) as string;
				const operation = this.getNodeParameter('operation', i) as string;

				let endpoint = '';
				let method: IHttpRequestMethods = 'GET';
				let body: IDataObject = {};
				let qs: IDataObject = {};

				// ==================== LIST ====================
				if (resource === 'list') {
					const objectName = this.getNodeParameter('objectName', i) as string;
					const options = this.getNodeParameter('listOptions', i) as IDataObject;

					if (operation === 'getList') {
						endpoint = `/list/${objectName}`;
					} else if (operation === 'getListByView') {
						const viewName = this.getNodeParameter('viewName', i) as string;
						endpoint = `/list/${objectName}/${viewName}`;
					}

					if (options.filter) qs.filter = options.filter;
					if (options.page !== undefined) qs.page = options.page;
					if (options.pageSize !== undefined) qs.pageSize = options.pageSize;
					if (options.orderBy) qs.orderBy = options.orderBy;
				}

				// ==================== OBJECT ====================
				else if (resource === 'object') {
					const objectName = this.getNodeParameter('objectName', i) as string;

					if (operation === 'create') {
						method = 'POST';
						endpoint = `/object/${objectName}`;
						const fields = this.getNodeParameter('fields.field', i, []) as Array<{
							name: string;
							value: string;
						}>;
						for (const field of fields) {
							body[field.name] = field.value;
						}
					} else if (operation === 'get') {
						const identifyBy = this.getNodeParameter('identifyBy', i) as string;
						if (identifyBy === 'id') {
							const objectId = this.getNodeParameter('objectId', i) as string;
							endpoint = `/object/${objectName}/${objectId}`;
						} else {
							const filter = this.getNodeParameter('filter', i) as string;
							endpoint = `/object/${objectName}`;
							qs.filter = filter;
						}
					} else if (operation === 'update') {
						method = 'PUT';
						const identifyBy = this.getNodeParameter('identifyBy', i) as string;
						const fields = this.getNodeParameter('fields.field', i, []) as Array<{
							name: string;
							value: string;
						}>;
						for (const field of fields) {
							body[field.name] = field.value;
						}

						if (identifyBy === 'id') {
							const objectId = this.getNodeParameter('objectId', i) as string;
							endpoint = `/object/${objectName}/${objectId}`;
						} else {
							const filter = this.getNodeParameter('filter', i) as string;
							endpoint = `/object/${objectName}`;
							qs.filter = filter;
						}
					} else if (operation === 'delete') {
						method = 'DELETE';
						const identifyBy = this.getNodeParameter('identifyBy', i) as string;
						if (identifyBy === 'id') {
							const objectId = this.getNodeParameter('objectId', i) as string;
							endpoint = `/object/${objectName}/${objectId}`;
						} else {
							const filter = this.getNodeParameter('filter', i) as string;
							endpoint = `/object/${objectName}`;
							qs.filter = filter;
						}
					}
				}

				// ==================== SCHEMA ====================
				else if (resource === 'schema') {
					const objectName = this.getNodeParameter('objectName', i) as string;

					if (operation === 'getSchema') {
						endpoint = `/schema/${objectName}`;
					} else if (operation === 'getSchemaByView') {
						const viewName = this.getNodeParameter('viewName', i) as string;
						endpoint = `/schema/${objectName}/${viewName}`;
					}
				}

				// ==================== PROCESS ====================
				else if (resource === 'process') {
					method = 'POST';
					const processName = this.getNodeParameter('processName', i) as string;
					const params = this.getNodeParameter('processParams.param', i, []) as Array<{
						name: string;
						value: string;
					}>;
					for (const param of params) {
						body[param.name] = param.value;
					}

					if (operation === 'execute') {
						endpoint = `/exec/${processName}`;
					} else if (operation === 'executeWithObject') {
						const objectName = this.getNodeParameter('objectName', i) as string;
						const identifyBy = this.getNodeParameter('processIdentifyBy', i) as string;

						if (identifyBy === 'id') {
							const objectId = this.getNodeParameter('processObjectId', i) as string;
							endpoint = `/exec/${processName}/${objectName}/${objectId}`;
						} else {
							const filter = this.getNodeParameter('processFilter', i) as string;
							endpoint = `/exec/${processName}/${objectName}`;
							qs.filter = filter;
						}
					}
				}

				// ==================== CONTEXT ====================
				else if (resource === 'context') {
					endpoint = '/context';
				}

				// Make API request
				const options: IDataObject = {
					method,
					url: `${baseUrl}${endpoint}`,
					qs,
					json: true,
				};

				if (Object.keys(body).length > 0) {
					options.body = body;
				}

				const responseData = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'flexgygoApi',
					options as any,
				);

				const executionData = this.helpers.constructExecutionMetaData(
					this.helpers.returnJsonArray(responseData),
					{ itemData: { item: i } },
				);
				returnData.push(...executionData);
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: { error: (error as Error).message },
						pairedItem: { item: i },
					});
					continue;
				}
				throw error;
			}
		}

		return [returnData];
	}
}
