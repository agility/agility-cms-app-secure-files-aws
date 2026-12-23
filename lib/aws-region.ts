/**
 * An AWS region name as it appears in the app's configuration, e.g. "us-east-1".
 * The region becomes part of the host name the S3 client calls, so it is
 * checked before a client is built.
 */
export function isValidRegion(region: unknown): region is string {
	return typeof region === "string" && /^[a-z0-9-]+$/.test(region)
}
