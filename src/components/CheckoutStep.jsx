function CheckoutStep({ step }) {
  return (
    <div className="mb-16 flex items-center justify-center gap-8">
      <div className="text-center">
        <div className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium ${step >= 1 ? "bg-[#8b6b5c] text-white" : "bg-gray-300 text-white"}`}>
          1
        </div>

        <p className="mt-2 text-sm text-gray-600">
          Delivery
        </p>
      </div>
      <div className={`h-[2px] w-[120px] ${step >= 2 ? "bg-[#8b6b5c]" : "bg-gray-300"}`}/>

      <div className="text-center">
        <div className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium ${step >= 2 ? "bg-[#8b6b5c] text-white" : "bg-gray-300 text-white"}`}>
          2
        </div>

        <p className="mt-2 text-sm text-gray-600">
          Payment
        </p>
      </div>

      <div className={`h-[2px] w-[120px] ${step >= 3 ? "bg-[#8b6b5c]" : "bg-gray-300"}`}/>

      <div className="text-center">
        <div className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium ${step >= 3 ? "bg-[#8b6b5c] text-white" : "bg-gray-300 text-white"}`}>
          3
        </div>

        <p className="mt-2 text-sm text-gray-600">
          Confirmation
        </p>
      </div>
    </div>
  );
}

export default CheckoutStep;