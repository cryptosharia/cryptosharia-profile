import { env as publicEnv } from '$env/dynamic/public';
import { env as privateEnv } from '$env/dynamic/private';
import createClient from 'openapi-fetch';

import type { paths } from '$lib/api/cs-api-types';

type Fetch = typeof globalThis.fetch;

export const createServerCsApiClient = (fetch?: Fetch) => {
	return createClient<paths>({
		baseUrl: publicEnv.PUBLIC_CS_API_URL,
		fetch,
		headers: {
			'Api-Key': privateEnv.CS_API_KEY
		}
	});
};
