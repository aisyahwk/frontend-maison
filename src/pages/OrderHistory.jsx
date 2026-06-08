import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getOrderHistory, uploadPaymentProof } from "../services/api";

const fmt = (n) =>
  `Rp ${Number(n).toLocaleString("id-ID")}`;

export default function OrderHistory() {

  const [orders,setOrders] = useState([]);
  const [loading,setLoading] = useState(true);
  const [files,setFiles] = useState({});

  useEffect(()=>{

    getOrderHistory()
      .then(setOrders)
      .finally(()=>setLoading(false));

  },[]);

  const handleUpload = async(id)=>{

  const file = files[id];

  if(!file){
    alert("Pilih file dulu");
    return;
  }

  try{

    const res =
      await uploadPaymentProof(
        id,
        file
      );

    alert(res.message);

    const updated =
      await getOrderHistory();

    setOrders(updated);

  }catch(err){

    alert(
      err.message
    );

  }

};
const statusColor = {

  pending_payment:
    "bg-yellow-100 text-yellow-700",

  waiting_verification:
    "bg-blue-100 text-blue-700",

  processing:
    "bg-purple-100 text-purple-700",

  shipping:
    "bg-indigo-100 text-indigo-700",

  completed:
    "bg-green-100 text-green-700",

  cancelled:
    "bg-red-100 text-red-700"
};

  const getStep = (status) => {

    switch(status){
        case "pending_payment":
            return 1;

        case "waiting_verification":
            return 2;

        case "processing":
            return 3;

        case "shipping":
            return 4;

        case "completed":
            return 5;

        default:
            return 1;
    }

  };

  return (
    <>
      <Navbar/>
      <section className="max-w-6xl mx-auto px-8py-14">

        <h1
          className="
          text-4xl
          font-semibold
          text-[#5e463d]
          "
        >
          Track Orders
        </h1>

        {loading &&
          <p className="mt-5">
            Loading...
          </p>
        }

        {orders.map(order=>{

          const step =
            getStep(order.status);

          return(

            <div
              key={order.id_order}className="bg-white rounded-[30px]shadow overflow-hidden mt-8"
            >

              <div
                className="
                bg-[#8b6b5c]
                text-white
                p-8
                "
              >

                <h2
                  className="
                  text-3xl
                  font-semibold
                  "
                >
                  Order #{order.id_order}
                </h2>

                <p className="opacity-80 mt-2">
                  {new Date(
                    order.tanggal_order
                  ).toLocaleString("id-ID")}
                </p>

              </div>

              <div className="p-8">

                <div
                  className="
                  flex
                  justify-between
                  items-center
                  mb-10
                  "
                >

                  {[
                    "Payment",
                    "Verification",
                    "Processing",
                    "Shipping",
                    "Completed"
                  ].map((label,index)=>(

                    <div
                      key={label}
                      className="
                      flex-1
                      text-center
                      "
                    >

                      <div
                        className={`
                        w-12
                        h-12
                        rounded-full
                        mx-auto
                        flex
                        items-center
                        justify-center
                        text-white
                        ${
                          index+1 <= step
                          ? "bg-[#8b6b5c]"
                          : "bg-gray-300"
                        }
                        `}
                      >
                        {index+1}
                      </div>

                      <p
                        className="
                        text-xs
                        mt-2
                        "
                      >
                        {label}
                      </p>

                    </div>

                  ))}

                </div>

                <div className="space-y-3">

                  {order.order_details?.map(item=>(

                    <div
                      key={item.id_order_detail}
                      className="
                      flex
                      justify-between
                      border-b
                      pb-3
                      "
                    >

                      <div>

                        <h3
                          className="
                          font-semibold
                          "
                        >
                          {item.product?.name}
                        </h3>

                        <p
                          className="
                          text-sm
                          text-gray-500
                          "
                        >
                          Qty :
                          {item.qty}
                        </p>

                      </div>

                      <div
                        className="
                        font-semibold
                        "
                      >
                        {fmt(item.subtotal)}
                      </div>

                    </div>

                  ))}

                </div>

                <div className="flex justify-between mt-6 pt-6 border-t font-bold text-xl">
                  <span>Total</span>
                  <span>{fmt(order.total_harga)}</span>
                </div>

                {order.payment?.payment_proof ? (
                  <div className="mt-5 text-left">
                    <a
                      href={`http://localhost:8080/payments/${order.payment.payment_proof}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-green-200 transition"
                    >
                      Lihat Bukti Pembayaran
                    </a>
                  </div>
                ) : (
                  order.payment?.method !== "cod" && (
                    <div className="mt-6 flex flex-col sm:flex-row gap-4 items-end border-t pt-6">
                      <div className="flex-1 text-left w-full">
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Upload Bukti Pembayaran ({order.payment?.method === "qris" ? "QRIS" : "Transfer Bank"})
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            setFiles((prev) => ({
                              ...prev,
                              [order.id_order]: e.target.files[0],
                            }))
                          }
                          className="w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gray-100 file:text-[#8b6b5c] hover:file:bg-gray-200 cursor-pointer border rounded-2xl p-2"
                        />
                      </div>
                      <button
                        onClick={() => handleUpload(order.id_order)}
                        className="bg-[#8b6b5c] hover:bg-[#72564a] text-white px-8 py-3 rounded-full text-sm font-semibold transition duration-200 shadow-sm w-full sm:w-auto h[46px]"
                      >
                        Upload
                      </button>
                    </div>
                  )
                )}

              </div>

            </div>

          );

        })}

      </section>

      <Footer/>
    </>
  );
}