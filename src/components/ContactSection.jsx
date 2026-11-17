export function ContactSection({ email, phone }) {
  const emailAddresses = email.split(",").map((address) => address.trim()).filter(Boolean);
  const phoneNumbers = phone.split(",").map((number) => number.trim()).filter(Boolean);
  const emailLink = `mailto:${emailAddresses.join(",")}?subject=Vikas%20and%20Twinkle%20Wedding%20celebration`;

  return (
    <section className="contact" id="contact">
      <p className="eyebrow">Questions or a note for us?</p>
      <h2>We’d love to hear from you.</h2>
      <img
        className="thank-you-sticker"
        src="/resources/sticker/Thank_You_Wedding_Invitation_Sticker.png"
        alt="Thank you for celebrating with us"
      />
      <a className="button" href={emailLink}>
        Contact Us
      </a>
      <div className="contact-details">
        <div className="contact-detail">
          <h3>Email</h3>
          <ul className="contact-list">
            {emailAddresses.map((address) => (
              <li key={address}>
                <a href={`mailto:${address}`}>{address}</a>
              </li>
            ))}
          </ul>
        </div>
        {phoneNumbers.length > 0 && (
          <div className="contact-detail">
            <h3>Phone</h3>
            <ul className="contact-list">
              {phoneNumbers.map((number) => (
                <li key={number}>
                  <a href={`tel:${number.replace(/[^\d+]/g, "")}`}>{number}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
