import { useEffect, useState } from "react";

const PHONE = "(max-width: 900px)";

// True on phones and small tablets, where Stonet renders as an app.
export function useIsPhone() {
  const get = () => typeof window !== "undefined" && window.matchMedia?.(PHONE).matches;
  const [phone, setPhone] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia?.(PHONE);
    if (!mq) return undefined;
    const on = () => setPhone(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return phone;
}

// "🇧🇷" -> "BR"
export const flagCode = (flag) => [...flag].map((c) => String.fromCharCode(c.codePointAt(0) - 0x1f1e6 + 65)).join("");
