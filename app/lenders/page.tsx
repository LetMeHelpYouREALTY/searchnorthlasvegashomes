import { Metadata } from "next"
import { CalendlyInline } from "../../components/CalendlyInline"
import { calendlyUrl } from "../../lib/calendly"
import { Button } from "../../components/Button/Button"

export const metadata: Metadata = {
  title: "Home Loans and Pre-Approval - North Las Vegas Financing Options",
  description: "Learn the main home loan types and book a free buyer consultation with Dr. Jan Duffy to plan your budget and get connected with a lender for pre-approval.",
}

export default function LendersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <h1 className="text-4xl md:text-6xl font-bold text-center mb-6">
            Home Loans and Pre-Approval
          </h1>
          <p className="text-xl text-center max-w-3xl mx-auto">
            See the main loan types, then book a free buyer consultation. Dr. Jan Duffy helps you plan your budget and connects you with a lender for pre-approval.
          </p>
        </div>
      </section>

      {/* Pre-Approval Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-900">
            Get Pre-Approved Today
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12">
            A pre-approval letter shows sellers you are ready to buy. Start with a free 30-minute call.
          </p>
          
          <div>
            <p className="text-gray-600 mb-4 text-center">Book a free buyer consultation. We cover your budget and connect you with a lender for pre-approval.</p>
            <CalendlyInline url={calendlyUrl("buyer", "inline", "/lenders")} />
          </div>
        </div>
      </section>

      {/* Loan Programs Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Loan Programs & Options
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-semibold mb-6 text-blue-600">
                Conventional Loans
              </h3>
              <p className="text-gray-600 mb-6">
                Traditional mortgage loans with competitive rates and flexible terms for qualified borrowers.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">Down payment: 3-20%</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">Credit score: 620+</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">No PMI with 20% down</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">Flexible terms: 15-30 years</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">Competitive interest rates</span>
                </div>
              </div>
              <Button href="/tools/mortgage-calculator" className="mt-6 bg-blue-600 text-white hover:bg-blue-700">
                Calculate Payment
              </Button>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-semibold mb-6 text-green-600">
                FHA Loans
              </h3>
              <p className="text-gray-600 mb-6">
                Government-backed loans with lower credit requirements and smaller down payments for first-time buyers.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span className="text-gray-700">Down payment: 3.5%</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span className="text-gray-700">Credit score: 580+</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span className="text-gray-700">Mortgage insurance required</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span className="text-gray-700">Loan limits apply</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span className="text-gray-700">Great for first-time buyers</span>
                </div>
              </div>
              <Button href="/tools/affordability" className="mt-6 bg-green-600 text-white hover:bg-green-700">
                Check Eligibility
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-semibold mb-6 text-purple-600">
                VA Loans
              </h3>
              <p className="text-gray-600 mb-6">
                Special financing for veterans, active-duty service members, and eligible spouses with excellent benefits.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-700">Down payment: 0%</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-700">No PMI required</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-700">Competitive rates</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-700">VA funding fee applies</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-700">Eligibility certificate required</span>
                </div>
              </div>
              <Button href="/contact" className="mt-6 bg-purple-600 text-white hover:bg-purple-700">
                Check Eligibility
              </Button>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-semibold mb-6 text-orange-600">
                USDA Loans
              </h3>
              <p className="text-gray-600 mb-6">
                Rural development loans for eligible properties in designated rural areas with zero down payment.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  <span className="text-gray-700">Down payment: 0%</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  <span className="text-gray-700">Income limits apply</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  <span className="text-gray-700">Property must be in eligible area</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  <span className="text-gray-700">Low interest rates</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  <span className="text-gray-700">Annual fee required</span>
                </div>
              </div>
              <Button href="/contact" className="mt-6 bg-orange-600 text-white hover:bg-orange-700">
                Check Eligibility
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Tips for Choosing a Lender
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Compare Multiple Lenders
              </h3>
              <p className="text-gray-600">
                Get quotes from at least 3-4 lenders to compare rates, fees, and terms. Don't just focus on the interest rate - consider the APR and closing costs.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Check Credentials
              </h3>
              <p className="text-gray-600">
                Verify that your lender is licensed and has good reviews. Look for lenders with experience in your local market and loan type.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Understand All Costs
              </h3>
              <p className="text-gray-600">
                Ask for a detailed breakdown of all costs including origination fees, appraisal fees, title insurance, and other closing costs.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Consider Customer Service
              </h3>
              <p className="text-gray-600">
                Choose a lender who is responsive and communicates clearly throughout the process. Good customer service can make a big difference.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Ask About Lock Periods
              </h3>
              <p className="text-gray-600">
                Understand how long your rate can be locked and what happens if the lock expires. This can protect you from rate increases.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Read Reviews
              </h3>
              <p className="text-gray-600">
                Check online reviews and ask for references from recent borrowers. This can give you insight into the lender's reputation and service quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Home Buying Journey?
          </h2>
          <p className="text-xl mb-8">
            Book a free buyer consultation, or try the payment calculator first.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href={calendlyUrl("buyer", "button", "/lenders")} className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
              Book a free buyer consultation
            </Button>
            <Button href="/tools/mortgage-calculator" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3">
              Calculate Payments
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
} 