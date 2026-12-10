export const ownerHandoffs: Record<string, [string, string]> = {
  "order-management": [
    "The exception queue before dispatch",
    "Record the order ID, fulfillment location, status timestamp and source of any mismatch. For a split order with one package already in transit, separate the affected item and preserve the dispatch evidence. Send the store lead a decision request before changing an address or committing to a new delivery date."
  ],
  "returns-support": [
    "A return record finance can reconcile",
    "Connect the return request to the order line, approved policy, authorization and parcel tracking. If only part of a bundle arrives, ask the warehouse owner to confirm the contents and condition. Keep the refund request pending until the store’s authorized reviewer records the decision."
  ],
  "inventory-admin": [
    "The variant-level discrepancy report",
    "Compare the variant SKU, warehouse record, reservations and storefront balance at a common refresh time. If the location count is lower than the quantity shown online, log the difference and source references. Let the inventory owner approve the adjustment and merchandising decide availability."
  ]
};
