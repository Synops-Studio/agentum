import { assetPath } from "@/lib/asset-path";
type SocialService = "telegram" | "instagram" | "bale" | "eitaa" | "rubika";

export function SocialServiceIcon({ service }: { service: SocialService }) {
  if (service === "telegram") {
    return <span className="grid size-8 place-items-center rounded-full bg-[#26a5e4]"><img src={assetPath("/catalog-assets/service-logos/telegram.svg")} alt="" className="size-8 brightness-0 invert" /></span>;
  }
  if (service === "instagram") {
    return <span className="grid size-8 place-items-center rounded-[9px] bg-gradient-to-tr from-[#ffdc80] via-[#f56040] to-[#833ab4]"><img src={assetPath("/catalog-assets/service-logos/instagram.svg")} alt="" className="size-6 brightness-0 invert" /></span>;
  }
  return <img src={assetPath(`/catalog-assets/service-logos/${service}.${service === "eitaa" ? "svg" : "ico"}`)} alt="" className="size-8 object-contain" />;
}
