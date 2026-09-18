import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DailyVerseModal from "@/components/DailyVerseModal";
import CronogramaModal from "@/components/CronogramaModal";
import FloatingForm from "@/components/FloatingForm";
import DonationModal from "@/components/DonationModal";
import Chatbot from "@/components/Chatbot";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
      <FloatingForm />
      <CronogramaModal />
      <DailyVerseModal />
      <DonationModal />
      <Chatbot />
    </>
  );
}
