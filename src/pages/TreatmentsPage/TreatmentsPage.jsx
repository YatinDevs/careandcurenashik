import React from "react";
import { useSEO } from "../../hooks/useSEO";

const TreatmentsPage = () => {
  useSEO("treatments");

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Dental Treatments</h1>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            Our Specialized Services
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Braces & Aligners</h3>
              <p>Modern orthodontic solutions for perfectly aligned teeth</p>
            </div>

            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Dental Implants</h3>
              <p>Permanent solutions for missing teeth</p>
            </div>

            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">General Dentistry</h3>
              <p>Comprehensive dental care for the whole family</p>
            </div>

            <div className="bg-teal-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Cosmetic Dentistry</h3>
              <p>Enhance your smile with our cosmetic procedures</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreatmentsPage;
