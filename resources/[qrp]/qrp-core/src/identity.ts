declare function GetPlayerName(player: number): string;
declare function GetPlayerIdentifierByType(player: number, kind: string): string | null;

export type LoginLink = "discord" | "steam";

export type Identity = {
  license: string;
  name: string;
  fivemId: string;
  links: LoginLink[];
};

function tail(value: string | null) {
  if (!value) return "";
  const cut = value.indexOf(":");
  return (cut >= 0 ? value.slice(cut + 1) : value).trim();
}

export function readIdentity(player: number): Identity | null {
  if (!Number.isInteger(player) || player <= 0) return null;
  let license = "";
  let fivemId = "";
  const links: LoginLink[] = [];
  try {
    license = tail(GetPlayerIdentifierByType(player, "license")).replace(/[^A-Za-z0-9]/g, "").slice(0, 80);
    fivemId = tail(GetPlayerIdentifierByType(player, "fivem")).replace(/\D/g, "").slice(0, 20);
    if (GetPlayerIdentifierByType(player, "discord")) links.push("discord");
    if (GetPlayerIdentifierByType(player, "steam")) links.push("steam");
  } catch {
    return null;
  }
  if (!/^[A-Za-z0-9]{16,80}$/.test(license)) return null;
  const rawName = GetPlayerName(player) || "";
  const name = rawName.replace(/[\u0000-\u001f]/g, "").trim().slice(0, 64) || "player";
  return { license, name, fivemId, links };
}
