import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const handleClick = () => {
    window.open("https://wa.me/919876543210", "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 w-14 h-14 bg-gradient-to-br from-[#25D366] to-[#1EBE57] text-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={28} />
    </button>
  );
}
