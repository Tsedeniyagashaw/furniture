import { Clock3, Percent, ShieldCheck, Truck } from 'lucide-react'


const Delivery = () => {
  const items = [
    {
      icon: <Percent size="3rem" className="text-yellow-700" />,
      title: "Discount",
      desc: "Every week new sales",
    },
    {
      icon: <Truck size="3rem" className="text-yellow-700" />,
      title: "Free Delivery",
      desc: "100% Free for all orders",
    },
    {
      icon: <Clock3 size="3rem" className="text-yellow-700" />,
      title: "Great Support 24/7",
      desc: "We care about your experiences",
    },
    {
      icon: <ShieldCheck size="3rem" className="text-yellow-700" />,
      title: "Secure Payment",
      desc: "100% Secure payment method",
    },
  ];

  return (
    <div className="lg:container mx-auto bg-white shadow-md p-8 rounded-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-4 p-4 hover:bg-yellow-50 rounded-xl transition-all duration-200"
          >
            <div className="flex-shrink-0">{item.icon}</div>
            <div>
              <h4 className="text-lg text-yellow-700 font-semibold mb-1">
                {item.title}
              </h4>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Delivery;
