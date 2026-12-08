export function generateContract({
  clientName,
  clientEmail,
  tierName,
  priceUsd,
  depositUsd,
  mwkRate,
  projectDescription,
  deliveryWeeks,
  orderId,
  agreedAt,
}: {
  clientName: string;
  clientEmail: string;
  tierName: string;
  priceUsd: number;
  depositUsd: number;
  mwkRate: number;
  projectDescription: string;
  deliveryWeeks: string;
  orderId: string;
  agreedAt: string;
}): string {
  const totalMwk = Math.round(priceUsd * mwkRate);
  const depositMwk = Math.round(depositUsd * mwkRate);

  return `
FREELANCE WEB DEVELOPMENT CONTRACT
====================================
Order Reference: ${orderId}
Date: ${agreedAt}

PARTIES
-------
Developer: Dan Hika (dntandika@yahoo.com)
Client:    ${clientName} (${clientEmail})

PROJECT SCOPE
-------------
Package:     ${tierName} Website Package
Description: ${projectDescription}

PAYMENT TERMS
-------------
Total Price:   $${priceUsd} USD (≈ MWK ${totalMwk.toLocaleString()} at today's rate of 1 USD = ${mwkRate} MWK)
Deposit (50%): $${depositUsd} USD (≈ MWK ${depositMwk.toLocaleString()})
Balance (50%): Due on project completion and client approval

The MWK amounts above are locked at the exchange rate on the date of this agreement.
Remaining balance will be invoiced in USD at the rate on the invoice date.

DELIVERY
--------
Estimated delivery: ${deliveryWeeks} from deposit payment confirmation.
Timeline begins only after the deposit has cleared.

REVISIONS
---------
Revisions are included as described in the package. Requests beyond the included
rounds will be scoped and quoted separately before work begins.

INTELLECTUAL PROPERTY
---------------------
Full ownership of the completed project transfers to the Client upon receipt of
the final payment. The Developer retains the right to display the work in a portfolio.

CANCELLATION
------------
If the Client cancels after the deposit is paid, the deposit is non-refundable.
If the Developer is unable to deliver, the full deposit will be refunded.

AGREEMENT
---------
By proceeding with payment, the Client (${clientName}) confirms they have read,
understood, and agree to the terms of this contract.

Agreed electronically on: ${agreedAt}
IP recorded for verification purposes.
`.trim();
}
