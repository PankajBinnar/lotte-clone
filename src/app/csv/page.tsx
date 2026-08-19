import { CsvContent } from "@/components/CsvContent";
import { Header } from "@/components/Header";

export const metadata = {
  title: "LOTTE CSV | Infants & Toddlers",
  description: "LOTTE Creating Shared Value - Infants and Toddlers",
};

export default function CsvPage() {
  return (
    <main className="min-h-screen bg-white w-full overflow-x-hidden relative">
      <Header />
      <CsvContent />
    </main>
  );
}
