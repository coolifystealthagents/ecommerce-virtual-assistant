type HandoffExample = {
  title: string;
  request: string;
  action: string;
  handoff: string;
  routine: string;
  review: string;
};

export const handoffExamples: Readonly<Partial<Record<string, HandoffExample>>> = {
  "product-listing-support": {
    "title": "A variant photo belongs to a different finish",
    "request": "A new product has two finishes with nearly identical SKUs. The supplied image sheet assigns the same main image to both, while the merchandising notes describe different finishes.",
    "action": "Compare the SKU map, approved images, and product attributes. Prepare the verified listing fields in draft and flag the disputed image for the catalog owner.",
    "handoff": "The owner receives the draft listing, a direct reference to the image mismatch, and a short list of fields that need approval before publication.",
    "routine": "Spot-check recently edited variants against the approved source, especially images, option order, and SKU mapping.",
    "review": "Review repeated listing corrections with merchandising so the next product brief resolves ambiguous fields earlier."
  },
  "order-management": {
    "title": "A customer changes an address after fulfillment starts",
    "request": "An address change arrives while an order is moving between the storefront and the fulfillment partner. The storefront still allows edits, but shipment status is unclear.",
    "action": "Check the order timeline and fulfillment acknowledgment. Record the new request and ask the authorized owner whether an address change is still possible before promising an update.",
    "handoff": "The owner gets the order reference, timestamps, and fulfillment response. The customer receives the approved disposition, and the order history shows what was changed.",
    "routine": "Reconcile exception orders against fulfillment updates before issuing customer-facing delivery commitments.",
    "review": "Review recurring handoff delays between the storefront and warehouse with the operations owner."
  },
  "returns-support": {
    "title": "A return contains a different variant",
    "request": "A returned item arrives under a valid return authorization, but the received variant differs from the one listed on the request. A refund is waiting in the queue.",
    "action": "Match the order, return authorization, and receiving note. Preserve the discrepancy and route it for the authorized refund decision rather than marking the return complete.",
    "handoff": "The reviewer receives the item identifiers, receiving evidence, and original request together. The final disposition can be logged against the same return.",
    "routine": "Check received returns for missing inspection notes or unmatched authorizations before the refund review window.",
    "review": "Review recurring variant mismatches with fulfillment to identify where packing or return instructions need clarification."
  },
  "marketplace-support": {
    "title": "A marketplace suppresses a listing",
    "request": "A previously active marketplace listing is suppressed after a catalog update. The notice identifies an attribute issue, but the product record and channel listing show different values.",
    "action": "Capture the notice, compare the affected attribute with the approved product source, and prepare a correction for the channel owner’s review. Keep the original listing reference.",
    "handoff": "The owner receives the proposed field change, the marketplace notice, and the source supporting the edit. The issue stays open until the channel confirms the listing status.",
    "routine": "Check open channel notices against submission and response deadlines before the next marketplace review.",
    "review": "Review repeat suppressions by attribute to improve the source data sent to each channel."
  },
  "customer-support": {
    "title": "A delivery complaint turns into a refund request",
    "request": "A shopper asks about a delayed package and then requests a refund. The carrier scan and the storefront show different delivery states.",
    "action": "Gather the order timeline, carrier reference, and customer messages. Use the approved acknowledgment and route the refund request to the person authorized under store policy.",
    "handoff": "The reviewer receives one ticket with the disputed status and requested remedy. The customer’s next update reflects the approved decision and stays in the same conversation.",
    "routine": "Check reopened tickets against earlier responses before sending a new message or changing their priority.",
    "review": "Review repeated delivery disputes with the support lead to refine the evidence collected at first contact."
  },
  "inventory-admin": {
    "title": "The warehouse and storefront disagree on stock",
    "request": "A replenishment appears in the warehouse record, but the storefront quantity has not changed. A promotion is scheduled for the affected variant.",
    "action": "Compare the SKU, receipt time, and inventory sync record. Flag the difference and identify the affected sales channels before asking the inventory owner to authorize any adjustment.",
    "handoff": "The owner gets a reconciliation note showing the two balances, the latest receipt, and the promotion dependency. Approved changes can be traced back to the source.",
    "routine": "Reconcile flagged variants before promotional pushes and record which system provided each quantity.",
    "review": "Review recurring sync discrepancies with operations and agree on when the queue should escalate instead of retrying."
  }
};
