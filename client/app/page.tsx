import HomePage from "../pages/Home/Homepage";
import ClientOnly from "@/components/ClientOnly/ClientOnly";
import SpinnerOverlayPortal from "@/components/Spinner/SpinnerOverlayPortal";

export default function Home() {
  return (
    <div>
      <HomePage />
      <ClientOnly>
        <SpinnerOverlayPortal />
      </ClientOnly>
    </div>
  );
}
