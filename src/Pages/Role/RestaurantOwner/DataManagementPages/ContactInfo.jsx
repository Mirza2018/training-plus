import React from "react";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiGlobe,
  FiUser,
  FiArrowRight,
} from "react-icons/fi";

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: <FiUser />,
      title: "Primary Contact",
      value: "Maurice Hughes",
      link: null,
    },
    {
      icon: <FiMail />,
      title: "Email Address",
      value: "contact@trainingplusapp.com",
      link: "mailto:contact@trainingplusapp.com",
    },
    {
      icon: <FiPhone />,
      title: "Phone Number",
      value: "+1 202 921 1107",
      link: "tel:+12029211107",
    },
    // {
    //   icon: <FiGlobe />,
    //   title: "Official Website",
    //   value: "trainingplusapp.com",
    //   link: "https://trainingplusapp.com",
    // },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-primary-color)] text-[var(--color-primary-text-color)] font-['Satoshi']">
      {/* Hero Header */}
      <div className="w-full py-20 px-4 text-center">
        <h1 className="font-['Eurostile'] font-black text-5xl md:text-7xl mb-6 tracking-tighter uppercase italic">
          Contact <span className="text-[var(--color-main-color)]">Us</span>
        </h1>
        <div className="h-1 w-20 bg-[var(--color-main-color)] mx-auto mb-6"></div>
        <p className="max-w-xl mx-auto text-gray-500 text-lg uppercase tracking-[0.2em] font-medium">
          Training Plus App Headquarters
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {contactDetails.map((item, index) => (
            <div
              key={index}
              className="bg-[var(--color-secondary-color)] p-8 rounded-xl border border-[var(--color-line-color)] hover:border-[var(--color-main-color)] transition-all duration-300 group"
            >
              <div className="text-[var(--color-main-color)] text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="font-['Eurostile'] font-bold text-xs uppercase tracking-widest text-gray-400 mb-2">
                {item.title}
              </h3>
              {item.link ? (
                <a
                  href={item.link}
                  className="text-lg font-bold break-all hover:text-[var(--color-main-color)] transition-colors italic"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-lg font-bold italic">{item.value}</p>
              )}
            </div>
          ))}
        </div>

        {/* Address & Map Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Address Card */}
          <div className="lg:col-span-1 bg-[var(--color-main-color)] text-white p-10 rounded-2xl flex flex-col justify-center relative overflow-hidden">
            <FiMapPin className="absolute -right-4 -bottom-4 text-white/10 text-9xl" />

            <h2 className="font-['Eurostile'] font-black text-3xl uppercase italic mb-6">
              Visit Our <br /> Office
            </h2>

            <div className="space-y-2 mb-8 relative z-10">
              <p className="text-xl font-medium">38645 Horace Ct</p>
              <p className="text-xl font-medium">Waterford, VA 20297</p>
            </div>

            <a
              href="https://www.google.com/maps/place/38645+Horace+Ct,+Waterford,+VA+20197,+USA/@39.1960088,-77.6760817,15z/data=!3m1!4b1!4m6!3m5!1s0x89b61a321d530cc5:0x356bbe858e57b3c3!8m2!3d39.1959926!4d-77.6658034!16s%2Fg%2F11ggsfch38?entry=ttu&g_ep=EgoyMDI2MDIxMS4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-['Eurostile'] font-bold uppercase tracking-widest text-sm hover:gap-4 transition-all group"
            >
              Get Directions <FiArrowRight />
            </a>
          </div>

          {/* Interactive Map */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden border border-[var(--color-line-color)] h-[400px] lg:h-auto shadow-xl">
            <iframe
              title="Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3092.1123456789!2d-77.616!3d39.188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDExJzE2LjgiTiA3N8KwMzYnNTcuNiJX!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(0.2)" }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
