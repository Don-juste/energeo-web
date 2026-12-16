import Image from "next/image";
import logo from "@/images/logo-energeo.png";

// L'icône de l'app suivie du nom, comme dans l'application.
export function Logo({ clair = false, taille = 36 }: { clair?: boolean; taille?: number }) {
  return (
    <span className="flex items-center gap-2.5">
      <Image src={logo} alt="" width={taille} height={taille} className="rounded-[25%]" />
      <span className={`text-xl font-extrabold tracking-wide ${clair ? "text-white" : "text-encre"}`}>ENERGEO</span>
    </span>
  );
}
