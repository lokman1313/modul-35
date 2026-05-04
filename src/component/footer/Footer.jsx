import React from 'react';

const Footer = () => {
    return (
        <div className='mt-10 bg-black text-white text-center'>
            <footer className="footer sm:footer-horizontal  p-10">
  <nav>
    <h6 className="footer-title">Services</h6>
    <a className="link link-hover">Branding</a>
    <a className="link link-hover">Design</a>
    <a className="link link-hover">Marketing</a>
    <a className="link link-hover">Advertisement</a>
  </nav>
  <nav>
    <h6 className="footer-title">Quick Links</h6>
    <a className="link link-hover">About us</a>
    <a className="link link-hover">Contact</a>
    <a className="link link-hover">Jobs</a>
    <a className="link link-hover">Press kit</a>
  </nav>
 
  <form>
    <h6 className="footer-title">Subscribe</h6>
    <fieldset className="w-80">
      <label>Subscribe to our newsletter for the latest updates.</label>
      <div className="join">
        <input
          type="text"
          placeholder="username@site.com"
          className="input input-bordered join-item" />
        <button className="btn btn-primary join-item">Subscribe</button>
      </div>
    </fieldset>
  </form>
  
</footer>
   <hr />
   <p className='p-3'>@2024 Your Company All Rights Reserved.</p>
        </div>
    );
};

export default Footer;