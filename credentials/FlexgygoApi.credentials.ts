import {
	IAuthenticateGeneric,
	ICredentialDataDecryptedObject,
	ICredentialTestRequest,
	ICredentialType,
	IHttpRequestHelper,
	INodeProperties,
} from 'n8n-workflow';

export class FlexgygoApi implements ICredentialType {
	name = 'flexgygoApi';
	displayName = 'Flexygo';
	documentationUrl = 'https://docs.flexygo.com';
	properties: INodeProperties[] = [
		{
			displayName: 'Base URL',
			name: 'baseUrl',
			type: 'string',
			default: '',
			placeholder: 'https://your-server.com/flexygo',
			description: 'The base URL of your Flexygo instance (without /webapi)',
			required: true,
		},
		{
			displayName: 'Username',
			name: 'username',
			type: 'string',
			default: '',
			required: true,
		},
		{
			displayName: 'Password',
			name: 'password',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
		},
		{
			displayName: 'Access Token',
			name: 'accessToken',
			type: 'hidden',
			typeOptions: {
				expirable: true,
			},
			default: '',
		},
		{
			displayName: 'Refresh Token',
			name: 'refreshToken',
			type: 'hidden',
			default: '',
		},
		{
			displayName: 'Token Expires At',
			name: 'expiresAt',
			type: 'hidden',
			default: 0,
		},
	];

	async preAuthentication(
		this: IHttpRequestHelper,
		credentials: ICredentialDataDecryptedObject,
	): Promise<ICredentialDataDecryptedObject> {
		const baseUrl = (credentials.baseUrl as string).replace(/\/$/, '');
		const tokenUrl = `${baseUrl}/token`;

		// Check if we have a refresh token and the access token is expired
		const refreshToken = credentials.refreshToken as string;
		const expiresAt = credentials.expiresAt as number;
		const now = Date.now();

		let body: string;

		if (refreshToken && expiresAt && now >= expiresAt) {
			// Use refresh token to get a new access token
			body = `grant_type=refresh_token&refresh_token=${encodeURIComponent(refreshToken)}`;
		} else {
			// Use password grant to get initial tokens
			body = `grant_type=password&username=${encodeURIComponent(credentials.username as string)}&password=${encodeURIComponent(credentials.password as string)}`;
		}

		const response = await this.helpers.httpRequest({
			method: 'POST',
			url: tokenUrl,
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body,
		});

		// Calculate expiration time (subtract 60 seconds as buffer)
		const expiresIn = (response.expires_in as number) || 3600;
		const newExpiresAt = Date.now() + (expiresIn - 60) * 1000;

		return {
			accessToken: response.access_token,
			refreshToken: response.refresh_token || refreshToken || '',
			expiresAt: newExpiresAt,
		};
	}

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.accessToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.baseUrl}}/webapi',
			url: '/context',
		},
	};
}
