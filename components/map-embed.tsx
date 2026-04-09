"use client";
import React from "react";

const MapEmbed = () => {
  return (
    <div style={{ width: "100%", height: "450px", border: 0 }}>
      <iframe
        title="Al Ameri Building - Barsha Heights"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.8971308000167!2d55.17376637519955!3d25.103114377776206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6b00501b3725%3A0xe279718197641e50!2sAl%20Ameri%20Building%20-%20Barsha%20Heights%20-%20Dubai!5e0!3m2!1sen!2sae!4v1714823143952!5m2!1sen!2sae"
        width="100%"
        height="100%"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        style={{ border: 0 }}
      ></iframe>
    </div>
  );
};

export default MapEmbed;
