import { env as publicEnv } from '$env/dynamic/public';
import createClient from 'openapi-fetch';

import type { paths } from '$lib/api/cs-api-types';

type Fetch = typeof globalThis.fetch;

export const createCsApiClient = (fetch?: Fetch) => {
	return createClient<paths>({
		baseUrl: publicEnv.PUBLIC_CS_API_URL,
		fetch
	});
};
