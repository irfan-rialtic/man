import ContactForm from "../components/ui/ContactForm";
import ScrollBox from "../components/layout/ScrollBox";

function Contact() {
  return (
    <>
      <header className="relative">
        <h1>Let's get in touch! </h1>
      </header>
      <ScrollBox className="contact-scroll">
        <ContactForm />
      </ScrollBox>
    </>
  );
}

export default Contact;
