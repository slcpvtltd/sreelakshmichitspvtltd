import { CheckCircle2, XCircle } from "lucide-react";

export default function WhyChits() {
  const comparisonData = [
    {
      feature: "Fixed Installments",
      bankFd: true,
      rd: true,
      mutualFunds: false,
      chits: true,
    },
    {
      feature: "Emergency Access to Lump Sum",
      bankFd: false,
      rd: false,
      mutualFunds: false,
      chits: true,
    },
    {
      feature: "Suitable for All Incomes",
      bankFd: false,
      rd: true,
      mutualFunds: false,
      chits: true,
    },
    {
      feature: "Personal Touch & Guidance",
      bankFd: false,
      rd: false,
      mutualFunds: false,
      chits: true,
    },
    {
      feature: "Community-Based",
      bankFd: false,
      rd: false,
      mutualFunds: false,
      chits: true,
    },
  ];

  return (
    <section id="WhyChits" className="py-16 md:py-24 bg-gray-50 scroll-mt-20">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            <span className="text-[#0051A1]">Chits vs</span> Other Savings Options
          </h2>
          <h3 className="text-gray-700 font-semibold mb-6 md:text-3xl text-2xl">
            Why Chits Make More Sense for Many?
          </h3>
          <p className="max-w-4xl mx-auto text-gray-600 md:text-2xl text-xl font-medium leading-relaxed">
            Traditional savings accounts, fixed deposits, or market-linked investments often come with limitations, low returns, or complexity. On the other hand, chits offer a unique blend of savings + borrowing flexibility.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto bg-white rounded-3xl shadow-xl border border-gray-100">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="p-6 md:text-xl text-sm font-bold text-gray-400 uppercase tracking-wider">Feature</th>
                <th className="p-6 md:text-xl text-sm font-bold text-gray-500 text-center">BANK FD</th>
                <th className="p-6 md:text-xl text-sm font-bold text-gray-500 text-center uppercase">Recurring Deposit</th>
                <th className="p-6 md:text-xl text-sm font-bold text-gray-500 text-center uppercase">Mutual Funds</th>
                <th className="p-6 md:text-xl text-sm font-bold text-[#0051A1] text-center uppercase bg-blue-50/50">Chit Fund</th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, index) => (
                <tr key={index} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50 transition-colors">
                  <td className="p-6 font-medium text-gray-700 text-xs md:text-xl ">{row.feature}</td>
                  
                  <td className="p-6 text-center">
                    {row.bankFd ? <CheckCircle2 className="mx-auto text-green-500 w-6 h-6" /> : <XCircle className="mx-auto text-red-400 w-6 h-6" />}
                  </td>
                  
                  <td className="p-6 text-center">
                    {row.rd ? <CheckCircle2 className="mx-auto text-green-500 w-6 h-6" /> : <XCircle className="mx-auto text-red-400 w-6 h-6" />}
                  </td>
                  
                  <td className="p-6 text-center">
                    {row.mutualFunds ? <CheckCircle2 className="mx-auto text-green-500 w-6 h-6" /> : <XCircle className="mx-auto text-red-400 w-6 h-6" />}
                  </td>

                  {/* Highlighted Chit Column */}
                  <td className="p-6 text-center bg-blue-50/30">
                    <CheckCircle2 className="mx-auto text-green-600 w-7 h-7" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}