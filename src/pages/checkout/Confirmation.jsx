import { useLocation, Link } from "react-router-dom";
import { useRef } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CheckoutStep from "../../components/CheckoutStep";

const fmt = (n) =>
  `Rp ${Number(n).toLocaleString("id-ID")}`;

function Confirmation() {

  const location = useLocation();
  const state =
    location.state ||
    JSON.parse(
      localStorage.getItem("lastOrder")
    );
  const printRef = useRef();
  const shipping = state?.shipping || 15000;
  const subtotal =
    (state?.items || []).reduce(
      (sum, item) =>
        sum + Number(item.subtotal),
      0
    );
  const total = state?.total_tagihan || subtotal + shipping;
  // const handlePrint = () => {
  // const content = printRef.current.innerHTML;
  //   const win =
  //     window.open("", "_blank");

  //   win.document.write(`
  //     <html>
  //     <head>
  //       <title>Invoice Maison Aiss</title>
  //       <style>
  //         body{
  //           font-family:Arial;
  //           padding:30px;
  //         }
  //       </style>
  //     </head>
  //     <body>
  //       ${content}
  //     </body>
  //     </html>
  //   `);

  //   win.document.close();
  //   win.print();

  // };

  return (
    <>
      <Navbar />
      <section className="max-w-4xl mx-auto px-8 py-14">
        <CheckoutStep step={3} />
        <div className="bg-[#f9f6f3] rounded-[30px] p-10 mt-8">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-green-500 text-white flex items-center justify-center text-4xl">
              ✓
            </div>

            <h1 className="text-4xl font-bold mt-6 text-[#5e463d]">Order Confirmed</h1>
            <p className="text-gray-500 mt-2">Thank you for shopping at Maison Aiss</p>
          </div>

          <div ref={printRef} className="mt-10  bg-white rounded-2xl p-8 border">
            <h2 className="text-2xl font-bold">Maison Aiss</h2>
            <p className="text-gray-500 mb-6">Order Receipt</p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <span>Order ID</span>
              <span>#{state?.order_id}</span>
              <span>Tanggal</span>
              <span>
                {state?.tanggal
                  ? new Date(
                    state.tanggal
                  ).toLocaleString("id-ID")
                  : "-"
                }
              </span>
              <span>Metode Bayar</span>
              <span>{state?.payment_method}</span>

              <span>Nama</span>
              <span>{state?.user?.nama}</span>

              <span>Alamat</span>
              <span>{state?.user?.alamat}</span>
            </div>

            <table className="w-full mt-8">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3">Produk</th>
                  <th className="text-left">Qty</th>
                  <th className="text-right">Subtotal</th>
                </tr>
              </thead>

              <tbody>
                {(state?.items || []).map(
                  (item, index) => (
                    <tr key={index} className="border-b">
                      <td className="py-3">
                        {item.name}
                      </td>

                      <td>
                        {item.qty}
                      </td>

                      <td className="text-right">
                        {fmt(item.subtotal)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>

            <div className="mt-6 space-y-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{fmt(subtotal)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{fmt(shipping)}</span>
              </div>

              <div className="flex justify-between font-bold text-xl border-t pt-3 ">

                <span>
                  Total
                </span>

                <span>
                  {fmt(total)}
                </span>

              </div>

            </div>

          </div>

          <div className="
            mt-8
            flex
            justify-center
            gap-4
          ">

            <a href={`http://localhost:8080/api/orders/${state?.order_id}/pdf`} target="_blank" rel="noreferrer">
              <button className="bg-[#8b6b5c] text-white px-8 py-4 rounded-full">
                Download Receipt
              </button>
            </a>
            <Link to="/orders">

              <button
                className="border border-[#8b6b5c] text-[#8b6b5c] px-8 py-4 rounded-full">
                Track Order
              </button>

            </Link>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Confirmation;