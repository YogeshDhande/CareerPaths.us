import SectionHeading from "../utils/SectionHeading"

const ShippingDeliveryPolicy = () => {
  return (
    <div className='container'>
        <SectionHeading HeadingName={'Shipping & Delivery Policy'}/>
        <small className="d-block w-100 text-end mb-5">
        Last updated on Sep 23 2025
      </small>
      <div>
      <h4 className="mb-4">Shipping & Delivery Policy</h4>

      <p className="mb-3">
        For <strong>international buyers</strong>, orders are shipped and delivered through
        <strong> Registered international courier companies</strong> and/or 
        <strong> International speed post</strong> only.
      </p>

      <p className="mb-3">
        For <strong>domestic buyers</strong>, orders are shipped through
        <strong> Registered domestic courier companies</strong> and/or
        <strong> Speed post</strong> only.
      </p>

      <p className="mb-3">
        Orders are typically shipped within <strong>7–10 days</strong>, or as per the delivery date
        agreed upon at the time of order confirmation. Delivery timelines are subject to courier company
        or post office norms.
      </p>

      <p className="mb-3">
        <strong>CareerPaths LLP</strong> is <strong>not liable for any delays</strong> caused
        by courier or postal services.  We guarantee only that the  shipment will be handed over to the
        courier/postal service within &amp; <strong>7–10 days</strong> of payment or as per agreed timelines.
      </p>

      <p className="mb-3">
        All orders will be delivered to the <strong>address provided by the buyer</strong> at the time of checkout.
      </p>

      <p className="mb-3">
        Confirmation of service delivery will be sent to your <strong>registered email ID</strong>.
      </p>

      <p className="mb-0">
        For any issues in utilizing our services, contact our helpdesk at 
        <a href="tel:9321133063" className="text-decoration-none"> 9321133063</a> or email us at
        <a href="mailto:CONTACT@CAREERPATHS.us" className="text-decoration-none"> CONTACT@CAREERPATHS.us</a>.
      </p>
    </div>
    </div>
  )
}

export default ShippingDeliveryPolicy