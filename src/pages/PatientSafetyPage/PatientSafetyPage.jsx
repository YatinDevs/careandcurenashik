import React from "react";
import { useSEO } from "../../hooks/useSEO";

const PatientSafetyPage = () => {
  useSEO("patientSafety");

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Patient Safety</h1>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            Our Commitment to Your Safety
          </h2>

          <p className="text-lg mb-4">
            At Dr. Joshi's Dental Clinic, your health and safety are our top
            priorities. We maintain the highest standards of sterilization and
            infection control.
          </p>

          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Sterilization Protocols
              </h3>
              <p>
                All instruments are sterilized using hospital-grade autoclaves
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                Disinfection Procedures
              </h3>
              <p>All surfaces are thoroughly disinfected between patients</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                Personal Protective Equipment
              </h3>
              <p>Our staff uses appropriate PPE for all procedures</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientSafetyPage;
