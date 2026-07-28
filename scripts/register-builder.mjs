// One-off registration of this app's Builder identity with the Vana Gateway.
// Run with: node --env-file=.env.local scripts/register-builder.mjs
// Requires VANA_PRIVATE_KEY and APP_URL to already be set in .env.local.
import { privateKeyToAccount } from "viem/accounts";

const GATEWAY_URL = "https://dp-rpc.vana.org";
const NETWORK = "mainnet";
const CHAIN_ID = 1480;
const VERIFYING_CONTRACT = "0x8325C0A0948483EdA023A1A2Fd895e62C5131234";

const account = privateKeyToAccount(process.env.VANA_PRIVATE_KEY);
const appUrl = process.env.APP_URL;

const message = {
  ownerAddress: account.address,
  granteeAddress: account.address,
  publicKey: account.publicKey,
  appUrl,
};

const signature = await account.signTypedData({
  domain: {
    name: "Vana Data Portability",
    version: "1",
    chainId: CHAIN_ID,
    verifyingContract: VERIFYING_CONTRACT,
  },
  types: {
    BuilderRegistration: [
      { name: "ownerAddress", type: "address" },
      { name: "granteeAddress", type: "address" },
      { name: "publicKey", type: "string" },
      { name: "appUrl", type: "string" },
    ],
  },
  primaryType: "BuilderRegistration",
  message,
});

console.log("Network:", NETWORK, `(chainId ${CHAIN_ID})`);
console.log("Registering:", { ownerAddress: account.address, granteeAddress: account.address, appUrl });

const response = await fetch(`${GATEWAY_URL}/v1/builders`, {
  method: "POST",
  headers: {
    "content-type": "application/json",
    authorization: `Web3Signed ${signature}`,
  },
  body: JSON.stringify(message),
});

if (!response.ok) {
  throw new Error(`Registration failed (${response.status}): ${await response.text()}`);
}

console.log("Registered app identity:", account.address);
console.log(await response.text());
