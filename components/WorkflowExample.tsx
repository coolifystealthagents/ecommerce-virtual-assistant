export function WorkflowExample() {
  return (
    <section className="workflow-example" aria-labelledby="workflow-example-title">
      <header>
        <p className="example-label">Illustrative workflow</p>
        <h2 id="workflow-example-title">From return request to stock update</h2>
        <p>A shopper sends back a jacket in a size that is nearly sold out.</p>
      </header>
      <ol className="example-stages">
        <li><strong>Return received</strong><p>Match the parcel to the return authorization and identify the exact variant.</p></li>
        <li><strong>Condition checked</strong><p>Record the warehouse inspection and flag any discrepancy for the store lead.</p></li>
        <li><strong>Stock updated</strong><p>After approval, update the variant count and send the approved customer message.</p></li>
      </ol>
    </section>
  );
}
