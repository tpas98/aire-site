import DocPage from '@/components/DocPage'

export const metadata = {
  title: "Shipping & Returns | Aire | Free Shipping Over $50",
  description: "Free shipping on orders over $50. Aire wellness pouches are packed in 1 to 2 business days. Free replacements for damaged or defective items.",
  alternates: { canonical: 'https://airepouches.com/shipping' },
}

export default function ShippingPage() {
  return (
    <DocPage
      title={<>Shipping &amp; Returns</>}
      sub={<>Simple, transparent policies. No fine print surprises.</>}
    >
      <div className="space-y-8">

          <section>
            <h2>Shipping</h2>
            <p className="mb-4">We currently ship to all 50 U.S. states. International shipping is not available at this time.</p>
            <p className="mb-4"><strong className="text-navy">Handling time:</strong> Orders are packed in 1 to 2 business days after payment is confirmed. You&apos;ll receive a confirmation email with tracking information once your order ships.</p>
            <p className="mb-4"><strong className="text-navy">Delivery time:</strong> Standard orders arrive 5 to 7 days after they are packed. Delivery times may vary depending on your location and carrier conditions.</p>
            <p className="mb-4"><strong className="text-navy">Shipping cost:</strong> Free on orders over $50. Standard shipping on orders under $50 is $8.</p>
            <p><strong className="text-navy">Total time:</strong> Most orders arrive about 6 to 9 days after they are placed (packed in 1 to 2 business days, plus 5 to 7 days in transit).</p>
          </section>

          <section>
            <h2>Order Tracking</h2>
            <p>Once your order ships, you&apos;ll receive an email with a tracking number. You can use this to monitor your delivery status. If you haven&apos;t received tracking information within 3 business days of placing your order, please contact us at <a href="mailto:hello@airepouches.com">hello@airepouches.com</a>.</p>
          </section>

          <section>
            <h2>Returns</h2>
            <p className="mb-4">You can return unopened cans within 30 days of delivery for a refund. Each can must still have its factory seal and be in its original packaging. Because pouches are taken orally, we can&apos;t accept opened cans.</p>
            <p className="mb-4">To start a return, email <a href="mailto:hello@airepouches.com">hello@airepouches.com</a> with your order number and we&apos;ll reply with instructions and a return address. Please don&apos;t send anything back before then. You cover return postage unless the mistake was ours.</p>
            <p>If your order arrives damaged, defective, or incorrect, we&apos;ll make it right — see <strong className="text-navy">Damaged or Defective Products</strong> below.</p>
          </section>

          <section>
            <h2>Refunds</h2>
            <p className="mb-4">Once we receive and check your return, or confirm a damaged, defective, or incorrect item, your refund goes to the original payment method within 5–10 business days. Your bank or card issuer may take additional time to post it.</p>
            <p>Original shipping charges are non-refundable unless the refund is due to a defective or incorrect product.</p>
          </section>

          <section>
            <h2>Damaged or Defective Products</h2>
            <p>If your order arrives damaged or you receive a defective product, please contact us within 7 days of delivery at <a href="mailto:hello@airepouches.com">hello@airepouches.com</a>. Include your order number and a photo of the issue, and we&apos;ll send a free replacement or issue a full refund. Your choice.</p>
          </section>

          <section>
            <h2>Lost Packages</h2>
            <p>If your tracking shows delivered but you haven&apos;t received your package, please check with neighbors and your building&apos;s mail area first. If you still can&apos;t locate it, contact us within 14 days of the delivery date shown and we&apos;ll work with the carrier to resolve the issue or send a replacement.</p>
          </section>

          <section>
            <h2>Questions?</h2>
            <p>For any shipping or return questions, reach out to <a href="mailto:hello@airepouches.com">hello@airepouches.com</a>. We typically respond within 24–48 hours.</p>
          </section>
      </div>
    </DocPage>
  )
}
