import whatsappIcon from '@/assets/whatsapp-icon.png';

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/551143783584"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 transition-all duration-300 hover:scale-110 hover:-translate-y-1"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <img 
        src={whatsappIcon} 
        alt="WhatsApp" 
        className="w-full h-full object-contain drop-shadow-lg"
      />
      {/* Pulse ring effect */}
      <span className="absolute inset-0 rounded-full bg-green-500/30 animate-ping" style={{ animationDuration: '2s' }} />
    </a>
  );
};

export default WhatsAppButton;