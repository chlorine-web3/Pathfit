// Issues a proof-of-work challenge for the ALTCHA widget to solve client-side.

import { altcha } from "@/lib/altcha";

export const GET = altcha.challengeHandler;
