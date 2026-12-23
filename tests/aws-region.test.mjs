// Run with `yarn test` (Node 22.18 or later, which reads the .ts file directly).
import assert from "node:assert/strict"
import { it } from "node:test"

import { isValidRegion } from "../lib/aws-region.ts"

it("accepts region names", () => {
	for (const region of ["us-east-1", "ca-central-1", "eu-west-3", "ap-southeast-2", "us-gov-west-1"]) {
		assert.equal(isValidRegion(region), true, region)
	}
})

it("refuses anything else", () => {
	for (const region of ["", " us-east-1", "US-EAST-1", "us-east-1.example.com", "example.com/", "us-east-1#", "a@b", null, undefined, 1]) {
		assert.equal(isValidRegion(region), false, String(region))
	}
})
