import { useRef } from 'react';
import emailjs from 'emailjs-com';

const Contact = () => {
  const form = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs.sendForm('service_hs010eo', 'template_aqbllzb', form.current, {
        publicKey: 'tXTaraNtRbIUdLg25',
      })
      .then(
        () => {
          console.log('SUCCESS!');
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
      e.target.reset()
  };

  return (
    <>
      <div className='container'>
        <div className="recipecontainer">
          <div className='black'><h1>CONTACT</h1></div>
        </div>
        <div className='booking-form-container'>
          <img src="../images/" alt="" />
          <form ref={form} onSubmit={handleSubmit}>
            <div>
              <label><b>First Name:</b></label>
              <input type="text" name='from_name' required />
            </div>
            <div>
              <label><b>Email:</b></label>
              <input type="email" name="from_email" required />
            </div>
            <div>
              <label><b>Phone Number:</b></label>
              <input type="tel" name="from_phone" required />
            </div>
            <div>
              <label><b>Recipe:</b></label>
              <input type="text" name="recipe_name" required/>
            </div>
            <div>
              <label><b>Message/Issue:</b></label>
              <input type="text" name="message" id="msg" />
            </div>
            <button type="submit">Submit</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Contact;
