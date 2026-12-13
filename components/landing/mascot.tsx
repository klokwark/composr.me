import Image from "next/image";
import { ShaderAnimation } from "@/components/ui/shader-animation";
import styles from "./mascot.module.css";

export function Mascot({ animated = true }: { animated?: boolean }) {
  return (
    <div className={styles.mascot}>
      <Image
        src="/art/composr-coda-ink.svg"
        alt="Coda, the Composr mascot"
        width={256}
        height={256}
        loading="eager"
        className="h-full w-full"
      />
      {animated && <ShaderAnimation className={styles.mascotShader} />}
    </div>
  );
}
